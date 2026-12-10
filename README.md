# ai-cli-commands

AI 코딩 CLI의 `/` 명령어와 인기 Skill, Plugin을 한곳에 모은 사이트예요. 항목을 누르면 명령어나 설치 명령어가 클립보드에 복사돼요.

사이트: https://wngus457.github.io/ai-cli-commands/

## 담긴 내용

### CLI 명령어

| 도구 | 개수 | 출처 |
|---|---|---|
| Claude Code | 126 | [code.claude.com/docs/en/commands](https://code.claude.com/docs/en/commands) |
| Codex | 62 | [learn.chatgpt.com/docs/developer-commands](https://learn.chatgpt.com/docs/developer-commands?surface=cli) |
| Antigravity CLI | 69 | [antigravity.google/docs/cli/reference](https://antigravity.google/docs/cli/reference/) |
| Copilot CLI | 118 | [docs.github.com/.../cli-command-reference](https://docs.github.com/en/copilot/reference/cli-command-reference) |

### Skill

[skills.sh](https://skills.sh)의 전체 기간 설치 수 상위 100개예요. 누르면 `npx skills add ...` 설치 명령어가 복사돼요. 이 명령어 하나로 Claude Code, Codex, Copilot 등 여러 에이전트에 설치할 수 있어요.

### Plugin

| 에이전트 | 개수 | 출처 | 순서 | 복사되는 명령어 |
|---|---|---|---|---|
| Claude Code | 50 | [claude.com/plugins](https://claude.com/plugins) | 설치 수 | `/plugin install 이름@claude-plugins-official` |
| Codex | 50 | [openai/plugins](https://github.com/openai/plugins) | 등록 순서 (설치 수 비공개) | `codex plugin add 이름@openai-curated` |

Skill과 Plugin 목록은 GitHub Actions가 매일 갱신해요. 새 항목이 들어오면 설명 번역용 이슈가 열려요. CLI 명령어 목록은 2026-12-07 기준이에요.

## 실행

빌드가 필요 없어요. `index.html`을 브라우저로 열면 돼요.

브라우저가 파일에서 클립보드 복사를 막으면 로컬 서버로 여세요.

```sh
npx serve .
```

## 수정하기

데이터는 모두 `commands.js`에 있어요. 해당 메뉴의 `commands` 배열을 고치면 돼요.

```js
["/command", "[args]", "한국어 설명"],
```

새 메뉴를 추가하려면 다음 두 곳을 고치세요.

1. `commands.js`의 `TOOLS`에 항목을 추가해요.
2. `index.html`의 `<nav>`에 `<a href="#key">이름</a>`을 추가해요.

명령어와 설명은 공식 문서나 원본에서 가져와 주세요. 자세한 데이터 형식은 `CLAUDE.md`에 있어요.
