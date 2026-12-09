# Relatório Técnico de Pentest — TechStore

> Preencha os campos abaixo e exporte o documento para **PDF**. Apague os textos de instrução (em itálico/entre colchetes) antes de entregar.

---

## Capa

- **Aluno(a):** [nome completo]
- **Matrícula:** [número]
- **Unidade curricular:** Codificação Segura
- **Data da avaliação:** [data]
- **Aplicação testada:** TechStore v1.4.2 (`http://localhost:8080`)

## 1. Introdução e escopo

*[Descreva em poucas linhas o que foi testado, o tipo de teste (caixa-branca) e as limitações. Cite o período da avaliação.]*

## 2. Metodologia e ferramentas

*[Liste as ferramentas utilizadas — OWASP ZAP, Burp Suite, Horusec — e como cada uma foi usada: varredura passiva/ativa, análise estática do código, interceptação e repetição de requisições, etc.]*

## 3. Critério de classificação de risco

Severidade segundo o CVSS v3.x:

| Severidade | Faixa CVSS | Ação |
|---|---|---|
| Crítica | 9,0 – 10,0 | Corrigir de imediato |
| Alta | 7,0 – 8,9 | Corrigir com prioridade |
| Média | 4,0 – 6,9 | Planejar a correção |
| Baixa | 0,1 – 3,9 | Corrigir no ciclo normal |

## 4. Resumo dos achados

| # | Vulnerabilidade | Severidade | OWASP / CWE | Flag recuperada? |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |

---

## 5. Detalhamento dos achados

> Repita este bloco para cada uma das 4 vulnerabilidades.

### Achado N — [título do problema]

- **Severidade:** [Crítica/Alta/Média/Baixa] — CVSS [nota]
- **Classificação:** OWASP Top 10 [categoria] · CWE-[número]
- **Localização:** [endpoint, ex.: `GET /api/...`] · [arquivo e linha, ex.: `backend/src/...:NN`]

**Descrição**
*[O que é a falha e por que ela existe.]*

**Passos para reprodução**
*[Numere os passos de forma que outra pessoa reproduza usando só o relatório. Inclua requisições, payloads e capturas de tela como evidência.]*

1.
2.
3.

**Evidência**
*[Prints do Burp/ZAP, requisição e resposta, trecho do código-fonte.]*

**Flag recuperada**
```
SENAC{...}
```

**Impacto**
*[O que um atacante conseguiria fazer explorando a falha.]*

**Recomendação de correção**
*[O que mudar, onde e como validar que foi corrigido. Você pode mostrar um trecho de código de exemplo, mas não precisa alterar a aplicação.]*

**Referências**
*[CWE, OWASP, documentação.]*

---

## 6. Conclusão

*[Visão geral do nível de segurança da aplicação e prioridades de correção.]*
