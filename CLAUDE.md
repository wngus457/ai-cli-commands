# ai-cli-commands

AI CLI 도구(Claude Code, Codex, Antigravity CLI, Copilot CLI)의 슬래시 명령어 모음 사이트. 클릭하면 명령어가 클립보드에 복사된다.

## 구조

- `index.html`: 화면, 스타일, 스크립트 전부. 빌드 없음, 의존성 없음.
- `commands.js`: 명령어 데이터. 전역 `TOOLS` 객체 하나.

## 데이터 형식

```js
TOOLS["<key>"] = {
  name: "표시 이름",
  source: "공식 문서 URL",
  commands: [["/command", "[args]", "한국어 설명"], ...],
};
```

- `key`는 URL 해시(`#codex`)와 사이드바 링크 `href`에 그대로 쓰인다.
- 인자가 없으면 `""`.
- 설명은 한국어, `~합니다` 체, 한 문장. 별칭은 `별칭: /x` 형식으로 끝에 붙인다.
- 하위 명령어(`/plugin install`)와 별칭도 각각 한 줄씩 넣는다.

## 규칙

- 명령어는 공식 문서에서만 가져온다. 기억으로 채우지 않는다.
- 문서에서 "삭제됨"이나 앱 전용으로 표시된 명령어는 넣지 않는다.
- 도구를 추가할 땐 `commands.js`에 항목 하나, `index.html`의 `<nav>`에 링크 한 줄을 추가한다.
- 수정 후 데이터 검사:
  ```sh
  node -e 'eval(require("fs").readFileSync("commands.js","utf8")+";globalThis.T=TOOLS");for(const[k,t]of Object.entries(T)){console.assert(t.commands.every(c=>c.length===3&&c[0].startsWith("/")),k);console.log(k,t.commands.length)}'
  ```

## 디자인

어두운 남색 테마. 색은 `index.html`의 `:root` 변수에만 둔다. 명령어는 테두리 있는 칩으로 표시하고, 복사하면 민트색 테두리와 오른쪽 끝 `✓ 복사됨`을 1.5초 보여준다.
