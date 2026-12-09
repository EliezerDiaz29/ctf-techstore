# Rubrica de avaliação

Avaliação por **conceitos** (metodologia Senac): **Insatisfatório · Satisfatório · Bom · Ótimo**.

A avaliação observa dois **indicadores** da unidade curricular. Cada indicador se desdobra em **habilidades**, descritas abaixo nos quatro conceitos. Para cada habilidade, localize a descrição que melhor corresponde ao que o aluno demonstrou no relatório.

O **conceito final** é um julgamento do conjunto — não uma média aritmética. As habilidades de **reprodução** (indicador 3) e de **recomendação de controles** (indicador 2) têm mais peso; a recuperação da flag é evidência de que a exploração funcionou, mas não define, sozinha, o conceito.

> Regra de ouro do relatório técnico: *outra pessoa reproduz o achado usando só o relatório.*

---

## Indicador 2 — Define os principais controles para segurança digital

### 2.1 Classifica a vulnerabilidade segundo padrões de referência (OWASP Top 10, CWE, severidade/CVSS)

| Conceito | Descrição |
|---|---|
| **Ótimo** | Classifica as 4 vulnerabilidades com precisão: OWASP, CWE e severidade coerentes com o impacto real. |
| **Bom** | Classifica corretamente a maioria das falhas, com imprecisões pontuais. |
| **Satisfatório** | Classifica parte das falhas, ou com enganos relevantes. |
| **Insatisfatório** | Não classifica ou classifica de forma incorreta. |

### 2.2 Avalia o impacto e o risco da vulnerabilidade

| Conceito | Descrição |
|---|---|
| **Ótimo** | Explica de forma realista e específica o que um atacante conseguiria em cada falha, relacionando com o negócio (dados, dinheiro, contas). |
| **Bom** | Descreve o impacto da maioria das falhas de forma coerente. |
| **Satisfatório** | Descreve o impacto de forma genérica, sem detalhar o cenário. |
| **Insatisfatório** | Não analisa o impacto ou o faz de forma incorreta. |

### 2.3 Recomenda os controles de correção adequados

| Conceito | Descrição |
|---|---|
| **Ótimo** | Para cada falha, diz **o que mudar, onde e como validar**; controles específicos e corretos (ex.: *prepared statements*, *allowlist*/DTO, escape de saída, `HttpOnly`/CSP, segredo em variável de ambiente). |
| **Bom** | Controles corretos e aplicáveis na maioria das falhas, com algum detalhe faltando. |
| **Satisfatório** | Recomendações genéricas ("valide as entradas", "atualize tudo") sem dizer o que/onde/como. |
| **Insatisfatório** | Não recomenda controles ou propõe algo incorreto/inviável. |

---

## Indicador 3 — Aplica as metodologias e técnicas para segurança digital

### 3.1 Reproduz a exploração com as ferramentas e evidências

| Conceito | Descrição |
|---|---|
| **Ótimo** | Passo a passo claro e completo de cada achado, com payloads, requisições e capturas (OWASP ZAP, Burp Suite, Horusec). Outra pessoa reproduz sem ajuda. Flags recuperadas e apresentadas. |
| **Bom** | Reprodução clara na maioria dos achados, com pequenas lacunas; evidências presentes, mas incompletas em algum ponto. |
| **Satisfatório** | Descreve a exploração, mas faltam passos ou evidências que permitam reproduzir com segurança. |
| **Insatisfatório** | Apenas cita a falha sem passos de reprodução, ou cola a saída bruta da ferramenta sem triagem. |

### 3.2 Localiza a falha no código-fonte (análise caixa-branca)

| Conceito | Descrição |
|---|---|
| **Ótimo** | Aponta endpoint e arquivo/linha de cada falha, demonstrando leitura e compreensão do código-fonte. |
| **Bom** | Localiza a maioria das falhas no código, com indicação suficiente para a equipe de desenvolvimento agir. |
| **Satisfatório** | Localiza algumas falhas apenas pelo comportamento (endpoint), sem relacionar ao código. |
| **Insatisfatório** | Não relaciona as falhas ao código-fonte. |

### 3.3 Estrutura o relatório técnico de pentest conforme a metodologia

| Conceito | Descrição |
|---|---|
| **Ótimo** | Segue a estrutura do relatório técnico (capa, escopo, metodologia, critério de risco, resumo, detalhamento, conclusão). Linguagem técnica adequada; cada achado aparece uma vez; tabela-resumo preenchida. |
| **Bom** | Estrutura completa com pequenas falhas de organização ou clareza. |
| **Satisfatório** | Estrutura incompleta; partes desorganizadas ou pouco claras. |
| **Insatisfatório** | Sem estrutura de relatório; texto solto ou apenas prints. |

---

## Composição do conceito final

Leitura do conjunto das habilidades dos dois indicadores:

- **Ótimo** — desempenho "Ótimo" ou "Bom" na maioria das habilidades, com destaque em **reprodução** (3.1) e **controles de correção** (2.3); domina a análise caixa-branca.
- **Bom** — a maioria das habilidades em "Bom"; reproduz e recomenda controles corretos, com lacunas pontuais.
- **Satisfatório** — atinge o mínimo: identifica e reproduz ao menos parte das falhas e esboça os controles, mesmo sem profundidade.
- **Insatisfatório** — não demonstra a competência: não reproduz as falhas nem propõe controles consistentes.

> Um aluno que não chega à flag, mas identifica a falha, demonstra o impacto e explica o controle de correção, pode alcançar **Bom** ou **Ótimo**. O inverso — colar flags sem reprodução nem correção — não ultrapassa **Insatisfatório**.
