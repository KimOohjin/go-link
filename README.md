# Go Link

주소창에 `go/google`을 입력하면 google.com으로 이동하는 Chrome 확장 프로그램.
`go`와 이름은 **대소문자를 구분하지 않습니다** (`GO/Google`, `Go/GOOGLE` 모두 동일).

Google, Bing, Naver, DuckDuckGo, Yahoo, Daum 검색창 입력과 `http://go/<이름>` 모두 지원합니다.

## 📦 다운로드
👉 **[최신 버전 압축파일 받기 (Releases)](https://github.com/KimOohjin/go-link/releases/latest)** — `GoLink_v1.3.1.zip`

## 🆕 업데이트 내역
### v1.3.1 — 주소창 자동완성
- 주소창에 `go` + **스페이스** 후 앞글자만 입력하면 저장된 링크를 **알파벳순으로 추천**합니다. ([사용법](#자동완성-이름-일부만-입력))
- 대소문자 구분 없음, 일치하는 링크가 없으면 "일치하는 링크 없음" 표시
- 방문 기록을 사용하지 않으므로 브라우저 종료 시 기록을 지우는 설정에서도 동작합니다.
- 기존 `go/이름` 직접 입력 방식은 그대로 동작합니다.

## 설치 (PC마다 1회)
1. [Releases](https://github.com/KimOohjin/go-link/releases/latest)에서 `GoLink_v1.3.1.zip`을 받아 **앞으로 계속 둘 폴더**에 압축 해제
   (또는 `git clone https://github.com/KimOohjin/go-link.git` / **Code → Download ZIP**)
2. Chrome에서 `chrome://extensions` → 우측 상단 **개발자 모드** 켜기
3. **압축해제된 확장 프로그램을 로드합니다** → 압축 푼 `extension` 폴더 선택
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
주소창에 `go` 입력 후 **스페이스(또는 Tab)** → 이름 앞글자만 입력하면 등록된 링크가 알파벳순으로 추천됩니다.

```
주소창: go [스페이스] g
  go/google   ← 맨 위 줄, Enter 한 번이면 이동
  go/gpt      ← 방향키로 골라 Enter
```
- 대소문자 무시, 아무것도 안 치면 전체 목록
- 브라우저가 확장에 허용하는 주소창 추천은 이 키워드 모드뿐이라 `go/g`(슬래시) 입력에는 추천이 뜨지 않습니다. `go/google`처럼 전체 입력하는 방식은 그대로 동작합니다.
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
1. [Releases](https://github.com/KimOohjin/go-link/releases/latest)에서 새 압축파일을 받습니다.
2. 압축을 풀고 `extension` 안의 파일을 **기존에 로드해 둔 폴더에 덮어쓰기** 합니다.
3. `chrome://extensions`(Edge는 `edge://extensions`)에서 Go Link의 **새로고침(↻) / 다시 로드**를 누르세요.

> ⚠️ 확장을 **다른 폴더에서 새로 로드**하면 브라우저가 다른 확장으로 인식해 **저장한 링크가 사라집니다**. 꼭 같은 폴더에 덮어쓰고, 미리 팝업의 **내보내기**로 링크를 백업해 두세요.

## 개발
`node extension/test.js` — 이름 매칭·자동완성 셀프체크.
