# ai-cli-commands

AI 코딩 CLI의 `/` 명령어를 한곳에 모은 사이트예요. 명령어를 누르면 클립보드에 복사돼요.

| 도구 | 출처 |
|---|---|
| Claude Code | [code.claude.com/docs/en/commands](https://code.claude.com/docs/en/commands) |
| Codex | [learn.chatgpt.com/docs/developer-commands](https://learn.chatgpt.com/docs/developer-commands?surface=cli) |
| Antigravity CLI | [antigravity.google/docs/cli/reference](https://antigravity.google/docs/cli/reference/) |
| Copilot CLI | [docs.github.com/.../cli-command-reference](https://docs.github.com/en/copilot/reference/cli-command-reference) |

명령어 목록은 2026-12-07 기준이에요.

## 실행

빌드가 필요 없어요. `index.html`을 브라우저로 열면 돼요.

브라우저가 파일에서 클립보드 복사를 막으면 로컬 서버로 여세요.

```sh
npx serve .
```

## 명령어 추가·수정

`commands.js`에서 해당 도구의 `commands` 배열을 고치면 돼요.

```js
["/command", "[args]", "한국어 설명"],
```

새 도구를 추가하려면 다음 두 곳을 고치세요.

1. `commands.js`의 `TOOLS`에 항목을 추가해요.
2. `index.html`의 `<nav>`에 `<a href="#key">key</a>`를 추가해요.

명령어는 공식 문서에서 가져와 주세요.
