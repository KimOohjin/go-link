// go/<name> 입력을 검색 URL 또는 http://go/<name> 에서 추출한다.
const SEARCH_HOST = /(^|\.)(google\.[a-z.]+|bing\.com|naver\.com|duckduckgo\.com|yahoo\.com|daum\.net)$/;

function parseGoName(urlString) {
  let u;
  try { u = new URL(urlString); } catch { return null; }
  let text = null;
  if (u.hostname.toLowerCase() === 'go') text = 'go' + u.pathname;
  else if (SEARCH_HOST.test(u.hostname.toLowerCase()))
    text = u.searchParams.get('q') || u.searchParams.get('query') || u.searchParams.get('p');
  const m = text && /^\s*go\/(.+?)\/?\s*$/i.exec(decodeURIComponent(text));
  return m ? m[1].toLowerCase() : null;
}

// 주소창 키워드 모드(go + 스페이스) 입력으로 등록된 이름을 접두어 매칭해 알파벳순으로 돌려준다.
// 'g', 'go/g', 'G' 모두 같은 결과. 빈 입력이면 전체 목록.
function suggestNames(names, input) {
  const q = String(input || '').trim().toLowerCase().replace(/^go\//, '').replace(/\/+$/, '');
  return names.filter((n) => n.toLowerCase().startsWith(q))
    .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
}

if (typeof module !== 'undefined') module.exports = { parseGoName, suggestNames };
