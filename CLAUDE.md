# ai-cli-commands

AI CLI 도구(Claude Code, Codex, Antigravity CLI, Copilot CLI)의 슬래시 명령어와 인기 Skill, Plugin 모음 사이트. 항목을 누르면 명령어나 설치 명령어가 클립보드에 복사된다.

## 구조

- `index.html`: 화면, 스타일, 스크립트 전부. 빌드 없음, 의존성 없음.
- `commands.js`: 데이터. 전역 `TOOLS` 객체 하나.
- `scripts/update.js`: `skills`, `plugins-claude-code`, `plugins-codex` 세 메뉴를 원본에서 다시 받아 순서와 설치 수를 갱신. 기존 설명은 유지하고 새 항목은 `""`. `.github/workflows/update.yml`이 매일 돌리고, 새 항목이 있으면 이슈를 연다.

## 사이드바

| 단락 | 메뉴 (key) | 출처 | 순서 |
|---|---|---|---|
| (맨 위) | `dashboard` | GoatCounter `counter/TOTAL.json` | 누적 방문자만 표시. `TOOLS`에 없고 `renderDashboard()`가 그린다 |
| CLI 명령어 | `claude-code`, `codex`, `antigravity`, `copilot` | 각 공식 문서 | 문서 순서 |
| Skill | `skills` (100개) | skills.sh | 전체 기간 설치 수 |
| Plugin | `plugins-claude-code` (50개) | claude.com/plugins | 설치 수 |
| Plugin | `plugins-codex` (50개) | github.com/openai/plugins `marketplace.json` | 등록 순서 (설치 수 비공개) |
| 토큰절약 | `caveman`, `ponytail` | 각 레포 README.md, INSTALL.md | 에이전트별 설치 방법 |

- `key`는 URL 해시(`#codex`)와 사이드바 링크 `href`에 그대로 쓰인다.
- 메뉴 이름은 사람이 읽는 이름(`Claude Code`)으로 쓰고, 개수는 스크립트가 자동으로 붙인다.
- Plugin 하위 메뉴 링크에는 `class="sub"`를 붙인다.

## 데이터 형식

```js
TOOLS["<key>"] = {
  name: "제목에 쓰는 이름",
  source: "출처 URL",
  hint: "안내 문구 (선택)",
  agents: ["..."], // 선택. 모든 항목에 같은 에이전트 태그를 붙인다
  commands: [[이름, 보조 줄, 설명, 복사할 문자열?, 에이전트 배열?], ...],
};
```

- 복사할 문자열을 생략하면 첫 칸(이름)이 복사된다.
- 에이전트 배열을 생략하면 `tool.agents`를 쓴다. 둘 다 없으면 태그를 표시하지 않는다.
- CLI 명령어: `["/command", "[args]", "설명"]`. 인자가 없으면 `""`.
- Skill: `[이름, 설치 수, 설명, 설치 명령어]`로 쓰고, `.map()`이 보조 줄을 `설치 N, 레포`로 만든다.
- Plugin: Claude Code는 `/plugin install 이름@claude-plugins-official`, Codex는 `codex plugin add 이름@openai-curated`를 `.map()`으로 만든다.
- 설명은 한국어, `~합니다` 체, 한 문장. 별칭은 `별칭: /x` 형식으로 끝에 붙인다.
- 하위 명령어(`/plugin install`)와 별칭도 각각 한 줄씩 넣는다.

## 규칙

- CLAUDE.md 파일은 150줄 이하로만 작성한다.
- 주석은 한글로만 작성한다.
- 명령어와 설명은 공식 문서나 원본(SKILL.md, plugin.json)에서만 가져온다. 기억으로 채우지 않는다. 원본에 설명이 없으면 `""`로 둔다.
- 문서에서 "삭제됨"이나 앱 전용으로 표시된 명령어는 넣지 않는다.
- 메뉴를 추가할 땐 `commands.js`에 항목 하나, `index.html`의 `<nav>`에 링크 한 줄을 추가한다.
- 수정 후 데이터 검사:
  ```sh
  node -e 'eval(require("fs").readFileSync("commands.js","utf8")+";globalThis.T=TOOLS");for(const[k,t]of Object.entries(T)){console.assert(t.commands.every(c=>c.length>=3&&c.slice(0,4).every(x=>typeof x==="string")),k);console.log(k,t.commands.length)}'
  ```

## 디자인

- 어두운 남색 테마. 색은 `index.html`의 `:root` 변수에만 둔다.
- 항목 이름은 테두리 있는 칩으로 표시한다. 복사하면 민트색 테두리와 오른쪽 끝 `✓ 복사됨`을 1.5초 보여준다.
- 에이전트 태그는 `✓ 복사됨` 바로 왼쪽에 둥근 태그로 표시한다.
- 사이드바: 밝은 일반 글꼴, 단락 사이 구분선, 선택 메뉴는 배경을 채운다. 선택 표시로 왼쪽 색 막대를 쓰지 않는다.
- Skill 화면에만 체크박스가 있다. 하나 이상 고르면 main 맨 위에 sticky 바가 뜨고, "설치 명령어 만들기"는 `installCommand()`로 같은 레포를 `--skill` 반복으로 묶고 레포끼리 `&&`로 이은 명령어를 만들어 복사한다.
