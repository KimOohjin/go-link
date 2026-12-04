importScripts('match.js');

const DEFAULTS = {
  google: 'https://www.google.com',
  naver: 'https://www.naver.com',
  github: 'https://github.com',
  youtube: 'https://www.youtube.com',
};
const SEARCH_DOMAINS = ['google.com', 'google.co.kr', 'bing.com', 'naver.com', 'duckduckgo.com', 'yahoo.com', 'daum.net'];
const esc =(s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// 주 경로: 네트워크 수준 리디렉트. 프리렌더/프리페치된 검색 페이지도 막는다.
async function syncRules() {
  const { links = {} } = await chrome.storage.sync.get('links');
  const old = await chrome.declarativeNetRequest.getDynamicRules();
  const add = [];
  Object.entries(links).forEach(([name, url], i) => {
    const n = esc(encodeURIComponent(name));
    const base = { priority: 1, action: { type: 'redirect', redirect: { url } } };
    // 정규식은 2KB(컴파일 후) 한도가 있어 호스트 조건은 requestDomains로 뺀다.
    add.push({ ...base, id: 2 * i + 1, condition: { resourceTypes: ['main_frame'], isUrlFilterCaseSensitive: false,
      requestDomains: SEARCH_DOMAINS, regexFilter: `[?&](q|query|p)=go(%2F|/)${n}(%2F|/)?(&|#|$)` } });
    add.push({ ...base, id: 2 * i + 2, condition: { resourceTypes: ['main_frame'], isUrlFilterCaseSensitive: false,
      regexFilter: `^https?://go/${n}/?([?#].*)?$` } });
  });
  await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: old.map((r) => r.id), addRules: add });
}

// 주소창에 'go/g'만 쳐도 go/google, go/github가 추천되도록 등록된 링크를 방문 기록에 넣어 둔다.
// (확장은 일반 주소창 입력에 추천을 직접 넣을 수 없어, 브라우저의 방문 기록 추천을 이용한다.)
// 브라우저는 방문 4회 이상 또는 최근 방문한 기록만 추천하므로 링크마다 방문을 최소 4회로 맞춘다.
const goUrl = (name) => 'http://go/' + encodeURIComponent(name);
const MIN_VISITS = 4;
const REFRESH_MS = 30 * 24 * 60 * 60 * 1000; // 기록 보관 기간(약 90일) 안에 주기적으로 갱신

// 설치 직후처럼 여러 이벤트가 겹쳐도 한 번에 하나씩만 돌도록 줄 세운다.
let historyQueue = Promise.resolve();
const queueHistory = (fn) => (historyQueue = historyQueue.then(fn).catch(console.error));

async function seedHistoryNow() {
  const { links = {} } = await chrome.storage.sync.get('links');
  for (const name of Object.keys(links)) {
    const url = goUrl(name);
    const visits = await chrome.history.getVisits({ url });
    const last = Math.max(0, ...visits.map((v) => v.visitTime || 0));
    let add = Math.max(0, MIN_VISITS - visits.length);
    if (!add && Date.now() - last > REFRESH_MS) add = 1;
    for (let i = 0; i < add; i++) await chrome.history.addUrl({ url });
  }
}

const seedHistory = () => queueHistory(seedHistoryNow);

async function forgetHistory(oldLinks = {}, newLinks = {}) {
  for (const name of Object.keys(oldLinks)) {
    if (!(name in newLinks)) await chrome.history.deleteUrl({ url: goUrl(name) });
  }
}

chrome.runtime.onInstalled.addListener(async () => {
  const { links } = await chrome.storage.sync.get('links');
  if (!links) await chrome.storage.sync.set({ links: DEFAULTS });
  syncRules();
  seedHistory();
});
chrome.runtime.onStartup.addListener(() => { syncRules(); seedHistory(); });
chrome.storage.onChanged.addListener((c, area) => {
  if (area !== 'sync' || !c.links) return;
  syncRules();
  queueHistory(() => forgetHistory(c.links.oldValue, c.links.newValue));
  seedHistory();
});

// 보조 경로: 위 규칙이 못 잡는 경우(다른 검색엔진 TLD, 공백 포함 입력 등)
async function go(d) {
  if (d.frameId !== 0) return;
  const name = parseGoName(d.url);
  if (!name) return;
  const { links = {} } = await chrome.storage.sync.get('links');
  if (links[name]) chrome.tabs.update(d.tabId, { url: links[name] });
}
chrome.webNavigation.onBeforeNavigate.addListener(go);
chrome.webNavigation.onCommitted.addListener(go);

// 주소창 자동완성: 'go' + 스페이스(또는 Tab) 후 한 글자만 쳐도 등록된 이름을 알파벳순으로 추천한다.
// 브라우저가 확장에 허용하는 주소창 추천은 이 키워드 모드(omnibox)뿐이다.
const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
const describe = (name, url) => `<match>go/${xml(name)}</match> <dim>-</dim> <url>${xml(url)}</url>`;

chrome.omnibox.onInputChanged.addListener(async (text, suggest) => {
  const { links = {} } = await chrome.storage.sync.get('links');
  const names = suggestNames(Object.keys(links), text);
  if (!names.length) {
    chrome.omnibox.setDefaultSuggestion({ description: `일치하는 링크 없음: go/${xml(text.trim())}` });
    suggest([]);
    return;
  }
  // 맨 위 줄(기본 제안) = 첫 번째 후보. Enter 한 번이면 그 사이트로 간다.
  chrome.omnibox.setDefaultSuggestion({ description: describe(names[0], links[names[0]]) });
  suggest(names.slice(1).map((n) => ({ content: n, description: describe(n, links[n]) })));
});

chrome.omnibox.onInputEntered.addListener(async (text, disposition) => {
  const { links = {} } = await chrome.storage.sync.get('links');
  const q = text.trim().toLowerCase().replace(/^go\//, '').replace(/\/+$/, '');
  const name = Object.keys(links).find((n) => n.toLowerCase() === q) || suggestNames(Object.keys(links), q)[0];
  if (!name) return;
  const url = links[name];
  if (disposition === 'currentTab') chrome.tabs.update({ url });
  else chrome.tabs.create({ url, active: disposition === 'newForegroundTab' });
});
