// Gera agencia/painel/index.html a partir de template.html, .claude/agents/*.md e agencia/CLAUDE.md
import fs from "node:fs"; import path from "node:path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const dir = path.join(root, ".claude/agents"); const AG = {};
for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".md"))) {
  const s = fs.readFileSync(path.join(dir, f), "utf8"); const m = s.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const name = m[1].match(/^name:\s*(.+)$/m)[1].trim(); const description = m[1].match(/^description:\s*(.+)$/m)[1].trim();
  const body = m[2].split("## Onde gravar")[0].trim();
  const padrao = (body.match(/## Tarefa padrão[^\n]*\n([^\n]+)/) || [,""])[1].trim();
  AG[name] = { description, body, padrao };
}
const house = fs.readFileSync(path.join(root, "agencia/CLAUDE.md"), "utf8").split("## Regras da casa")[1].split("## Como o maestro")[0];
const J = x => JSON.stringify(x).replace(/</g, "\\u003c");
const html = fs.readFileSync(path.join(root, "agencia/painel/template.html"), "utf8")
  .replace("__AGENTS__", () => J(AG)).replace("__HOUSE__", () => J("REGRAS DA CASA (valem para todos os agentes):" + house.trim()));
fs.writeFileSync(path.join(root, "agencia/painel/index.html"), html);
console.log("ok", Object.keys(AG).length, "agentes", html.length, "bytes");
