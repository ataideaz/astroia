# Como instalar no notebook

Estes arquivos complementam o `CLAUDE.md` que você já usa na pasta `C:\Users\ataid\Claude\sap-analise`. Nada do que já existe muda.

1. Copie a pasta `.claude` daqui para dentro de `C:\Users\ataid\Claude\sap-analise\` (fica `sap-analise\.claude\agents\` e `sap-analise\.claude\commands\`).
2. Crie a pasta `sap-analise\base-conhecimento\`.
3. Abra o Claude Code em `sap-analise` (feche e abra se já estava aberto: os agentes carregam no início).

## Comandos

| Comando | Faz |
|---|---|
| `/chamado MG-46400 Cerradinho QAS` | Cria a pasta, faz a triagem e prepara a rodada 1 com o comando do PowerShell |
| `/rodou` | Depois de rodar no PowerShell: lê o resultado, conclui ou prepara a próxima rodada |
| `/entregar` | Análise, textos no idioma do cliente, TECH SPEC em Word e revisão final |
| `/kb` | Transforma o chamado resolvido em artigo da base de conhecimento |

## Agentes

triagem-chamado · investigador-mm · analista-abap · redator-entregaveis · tech-spec · revisor-sap · documentador-kb

Todos seguem as regras invioláveis do seu `CLAUDE.md`: somente leitura, senha nunca passa pelo Claude, nada é postado, e o `adt_ro.ps1` só você roda.
