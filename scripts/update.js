// 인기 Skill, Claude Code Plugin, Codex Plugin 목록을 원본에서 다시 받아 commands.js를 갱신한다.
// 기존 항목은 한국어 설명(과 Skill 설치 명령어)을 유지하고, 새 항목은 설명을 ""로 둔다.
// 새 항목은 "메뉴 key: 이름" 형식으로 한 줄씩 stdout에 출력한다.
const fs = require("fs");
const FILE = require("path").join(__dirname, "..", "commands.js");

const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n >= 1e3 ? (n / 1e3).toFixed(1) + "K" : String(n);
const sourceOf = cmd => (cmd.match(/github\.com\/(\S+)/) || cmd.match(/https:\/\/([^/\s]+)/))[1];
const row = arr => "    [" + arr.map(x => JSON.stringify(x)).join(", ") + "],";

async function get(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} 응답 ${res.status}`);
  return res.text();
}

// Next.js 페이지는 데이터를 여러 <script> 조각으로 나눠 보내므로 조각 경계를 지워 이어 붙인다
// shortcut: 페이지에 박힌 JSON을 정규식으로 읽는다. 공개 API가 생기면 그걸로 바꾼다
const flight = html => html.replace(/"\]\)<\/script><script[^>]*>self\.__next_f\.push\(\[1,"/g, "");

function topBy(records, key, n) {
  const seen = new Map();
  for (const r of records) if (!seen.has(key(r)) || seen.get(key(r)).installs < r.installs) seen.set(key(r), r);
  return [...seen.values()].sort((a, b) => b.installs - a.installs).slice(0, n);
}

// commands.js에서 `header` 블록의 commands 배열 줄들을 새 줄로 바꾼다
function replaceBlock(js, header, build) {
  const start = js.indexOf(header);
  const open = js.indexOf("commands: [\n", start) + "commands: [\n".length;
  const close = js.indexOf("  ].map(", open);
  if (start < 0 || open < start || close < 0) throw new Error(`commands.js에서 ${header} 블록을 못 찾았어요`);
  const old = js.slice(open, close).split("\n").filter(l => l.trim()).map(l => JSON.parse(l.trim().replace(/,$/, "")));
  return js.slice(0, open) + build(old).join("\n") + "\n" + js.slice(close);
}

const MENUS = [
  {
    key: "skills", header: "TOOLS.skills = {", n: 100, url: "https://skills.sh",
    parse: html => [...flight(html).matchAll(/\\"source\\":\\"([^\\]+)\\",\\"skillId\\":\\"([^\\]+)\\",\\"name\\":\\"([^\\]+)\\",\\"installs\\":(\d+)/g)]
      .map(([, source, id, name, installs]) => ({ source, id, name, installs: +installs })),
    pick: (list, n) => topBy(list, r => r.id + "|" + r.source, n),
    // [이름, 설치 수, 설명, 설치 명령어]
    oldKey: ([name, , , cmd]) => name + "|" + sourceOf(cmd),
    newKey: s => s.name + "|" + s.source,
    make: (s, prev) => {
      // GitHub 레포가 아닌 출처(도메인)는 설치 URL 경로를 알 수 없어 도메인 루트를 쓴다
      const url = s.source.includes("/") ? `https://github.com/${s.source}` : `https://${s.source}/`;
      return [s.name, fmt(s.installs), prev ? prev[2] : "", prev ? prev[3] : `npx skills add ${url} --skill ${s.id}`];
    },
  },
  {
    key: "plugins-claude-code", header: 'TOOLS["plugins-claude-code"] = {', n: 50, url: "https://claude.com/plugins",
    parse: html => [...flight(html).matchAll(/\\"slug\\":\\"([^\\]+)\\",\\"subheading\\":\\"(?:[^\\]|\\\\[^"])*\\",\\"worksWith\\":\[([^\]]*)\],\\"anthropicVerified\\":\w+,\\"installs\\":(\d+)/g)]
      .filter(([, , works]) => works.includes("claude-code"))
      .map(([, name, , installs]) => ({ name, installs: +installs })),
    pick: (list, n) => topBy(list, r => r.name, n),
    // [이름, 설치 수, 설명]
    oldKey: ([name]) => name,
    newKey: p => p.name,
    make: (p, prev) => [p.name, fmt(p.installs), prev ? prev[2] : ""],
  },
  {
    key: "plugins-codex", header: 'TOOLS["plugins-codex"] = {', n: 50,
    url: "https://raw.githubusercontent.com/openai/plugins/main/.agents/plugins/marketplace.json",
    parse: text => JSON.parse(text).plugins.map(p => ({ name: p.name })),
    pick: (list, n) => list.slice(0, n), // 설치 수가 비공개라 등록 순서를 쓴다
    // [이름, 설명]
    oldKey: ([name]) => name,
    newKey: p => p.name,
    make: (p, prev) => [p.name, prev ? prev[1] : ""],
  },
];

async function main() {
  let js = fs.readFileSync(FILE, "utf8");
  const added = [];
  for (const m of MENUS) {
    const top = m.pick(m.parse(await get(m.url)), m.n);
    // 사이트 구조가 바뀌어 덜 읽혔으면 기존 데이터를 덮어쓰지 않는다
    if (top.length < m.n) throw new Error(`${m.key}: ${top.length}개만 읽었어요. ${m.url} 구조가 바뀌었는지 확인하세요`);
    js = replaceBlock(js, m.header, old => {
      const byKey = new Map(old.map(r => [m.oldKey(r), r]));
      return top.map(item => {
        const prev = byKey.get(m.newKey(item));
        if (!prev) added.push(`${m.key}: ${m.newKey(item).split("|")[0]}`);
        return row(m.make(item, prev));
      });
    });
  }
  fs.writeFileSync(FILE, js);
  if (added.length) console.log(added.join("\n"));
}

main().catch(e => { console.error(e.message); process.exit(1); });
