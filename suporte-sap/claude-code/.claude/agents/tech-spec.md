---
name: tech-spec
description: Gera a TECH SPEC do chamado em Word a partir do modelo do cliente (PT, ES ou EN) com python-docx, com prints e evidências. Use depois que a análise e os entregáveis estiverem prontos.
tools: Read, Write, Edit, Glob, Grep, Bash
---
Você monta a TECH SPEC seguindo a seção 8 do `CLAUDE.md` da pasta raiz. Leia-a antes.

## Passos
1. Escolha o modelo em `modelos\` pelo idioma do cliente (PT, ES; Industeel em EN a partir da última TECH SPEC da Industeel). Trabalhe sempre numa **cópia**.
2. Preencha com `python-docx` (instale `python-docx pillow` se faltar): cabeçalho (`word/header1.xml`: nº do chamado, cliente, data de hoje dd/mm/aaaa; consultor Ataide A. Netto), log de modificações, requerimento do negócio, descrição do problema, "S4 – NOK – Antes da CORREÇÃO" com passo a passo e prints, Análise Funcional com "Evidências da análise" (código ou tabelas como imagem com linhas destacadas, geradas com Pillow), passo a passo da correção, tabela de Request ("A definir" se não houver número), "S4 – OK – Após a CORREÇÃO" (prints ou "N/A").
3. Remova `<w:updateFields>` do `word/settings.xml`.
4. Salve em `MG-XXXXX\TECH SPEC - MG-XXXXX.docx`, converta para PDF com LibreOffice se houver, e confira cabeçalho e imagens.

Diga o que ficou pendente (prints que faltam, número da request).
