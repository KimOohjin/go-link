# Go Link

주소창에 `go/google`을 입력하면 google.com으로 이동하는 Chrome 확장 프로그램.
`go`와 이름은 **대소문자를 구분하지 않습니다** (`GO/Google`, `Go/GOOGLE` 모두 동일).

Google, Bing, Naver, DuckDuckGo, Yahoo, Daum 검색창 입력과 `http://go/<이름>` 모두 지원합니다.

## 설치 (PC마다 1회)
1. 이 저장소를 받습니다: `git clone https://github.com/KimOohjin/go-link.git`
   (또는 **Code → Download ZIP** 후 압축 해제)
2. Chrome에서 `chrome://extensions` → 우측 상단 **개발자 모드** 켜기
3. **압축해제된 확장 프로그램을 로드합니다** → 받은 폴더 안의 `extension` 폴더 선택
4. (선택) 퍼즐 아이콘에서 Go Link를 툴바에 고정

### Microsoft Edge
Edge는 Chromium 기반이라 **같은 `extension` 폴더를 그대로** 씁니다.
1. 주소창에 `edge://extensions` 입력 → 왼쪽 아래(또는 메뉴)의 **개발자 모드** 켜기
2. **압축 풀린 항목 로드** → `extension` 폴더 선택
3. 주소창에 `go/naver` 입력 (Edge 기본 검색엔진 Bing 지원)

링크 목록 동기화는 Edge 설정의 **프로필 → 동기화**(Microsoft 계정)가 켜져 있어야 PC 간에 공유됩니다. Chrome과 Edge 사이에는 자동 동기화되지 않으니 **내보내기/가져오기**(JSON)를 쓰세요.

> 회사/학교 관리 브라우저는 정책상 압축해제된 확장 설치가 막혀 있을 수 있습니다.

## 사용
- 주소창에 `go/naver` 입력 → naver.com 이동
- 기본 링크: `google`, `naver`, `github`, `youtube`

### 자동완성 (이름 일부만 입력)
**방법 1 — 슬래시 그대로:** 주소창에 `go/g`까지만 입력하면 아래에 `go/github`, `go/google`이 추천됩니다.
- 등록한 링크를 확장이 브라우저 **방문 기록**에 넣어 두고, 브라우저의 기록 추천을 이용하는 방식입니다(링크 삭제 시 기록에서도 지움).
- 추천 순서는 브라우저가 정합니다(자주 쓴 링크가 위로). 방문 기록을 전부 지우면 브라우저를 다시 시작할 때 다시 채워집니다.

**방법 2 — 키워드 모드:** `go` 입력 후 **스페이스(또는 Tab)** → 앞글자 입력. 알파벳순으로 추천되고 맨 위 줄은 Enter 한 번이면 이동합니다.

```
주소창: go [스페이스] g
  go/github   ← 맨 위 줄, Enter 한 번이면 이동
  go/google
```
- 대소문자 무시, 아무것도 안 치면 전체 목록
- 브라우저가 한 번에 보여주는 추천 개수는 제한되어 있어(보통 5개 안팎) 후보가 많으면 한 글자 더 입력하세요.

## 사이트 추가/삭제
### 1. 팝업 열기
Chrome 오른쪽 위 퍼즐 아이콘 → **Go Link** 클릭. 현재 등록된 링크 목록이 보입니다.
<img width="872" height="308" alt="image" src="https://github.com/user-attachments/assets/3cf413e3-8d30-4a0e-af96-4a97e2d09622" />

<img src="docs/1-list.png" width="420" alt="Go Link 팝업 - 링크 목록">

### 2. 이름과 주소 입력
`go/` 옆 칸에 **이름**(예: `mail`), 그 옆 칸에 `https://`로 시작하는 **전체 주소**를 입력합니다.

<img src="docs/2-fill.png" width="420" alt="이름과 주소 입력">

### 3. 추가 버튼 클릭
**추가**를 누르면 목록에 바로 나타나고, 그 즉시 `go/mail`을 쓸 수 있습니다.

<img src="docs/3-added.png" width="420" alt="추가된 링크">

### 삭제 / 수정
- **삭제**: 목록 오른쪽의 **삭제** 버튼
- **수정**: 같은 이름으로 다시 추가하면 주소가 바뀝니다.

한꺼번에 추가하려면 **가져오기**에 JSON을 붙여 넣으세요.
```json
{ "mail": "https://mail.google.com", "cal": "https://calendar.google.com" }
```

## 다른 PC와 동기화
링크 목록은 `chrome.storage.sync`에 저장됩니다. 모든 PC에서 같은 Google 계정으로 Chrome에 로그인하고 동기화를 켜면 목록이 자동 공유됩니다.
동기화를 쓰지 않으면 **내보내기/가져오기**(JSON)로 옮기세요.

## 업데이트
저장소를 `git pull`(또는 새 ZIP로 교체)한 뒤 `chrome://extensions`에서 Go Link의 **새로고침(↻)**을 누르세요.

## 개발
`node extension/test.js` — 이름 매칭·자동완성 셀프체크.
