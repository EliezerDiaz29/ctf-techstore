# TechStore — Avaliação de Codificação Segura

Bem-vindo(a) à avaliação final da unidade curricular. A **TechStore** é uma loja virtual fictícia de produtos de tecnologia. A equipe de desenvolvimento entregou o sistema, e a diretoria contratou você como **analista de segurança** para um teste caixa-branca (white-box) antes de colocar a loja no ar.

Seu trabalho é **encontrar 4 vulnerabilidades**, recuperar as **4 flags** escondidas no sistema e entregar um **relatório técnico de pentest**.

---

## Briefing do cliente

A TechStore tem os seguintes tipos de conta e funcionalidades:

- **Cliente**: navega pelo catálogo, busca produtos, escreve e denuncia avaliações, edita o próprio perfil e consulta seus pedidos.
- **Gerente**: acessa o painel da gerência, com o relatório de vendas.
- **Administrador**: acessa as configurações do sistema, incluindo integrações de pagamento.
- **Moderação**: quando uma avaliação é denunciada, a equipe de moderação **abre a página do produto, já autenticada**, para revisar o conteúdo.

A diretoria comentou três coisas que achou "estranhas" no sistema e quer que você investigue:

1. "As avaliações dos produtos aceitam um pouco de formatação, achei interessante."
2. "A busca de produtos às vezes retorna um erro esquisito quando eu digito aspas."
3. "O time de pagamentos deixou umas chaves no código durante o desenvolvimento, será que removeram tudo?"

> As flags têm o formato `SENAC{...}` e são **individuais**: foram geradas a partir da sua matrícula. A flag de um colega **não vale** para você.

---

## Pré-requisitos

- [Docker](https://docs.docker.com/get-docker/) e Docker Compose
- Navegador
- Ferramentas da disciplina: **OWASP ZAP**, **Burp Suite** e **Horusec**

## Como subir o ambiente

1. Clone o repositório e entre na pasta.
2. Copie o arquivo de exemplo e preencha os dados:
   ```bash
   cp .env.example .env
   ```
   Abra o `.env` e preencha:
   - `ALUNO_MATRICULA` — sua matrícula (somente números)
   - `CHAVE_PROVA` — a chave que o professor informa no início da prova
3. Suba os containers:
   ```bash
   docker compose up --build
   ```
4. Acesse **http://localhost:8080**

Conta de cliente para teste: **usuário** `aluno` · **senha** `aluno123`
(ou crie a sua própria conta na tela de cadastro).

> Reiniciar os containers restaura o banco ao estado inicial. Pode testar à vontade.

---

## Escopo da avaliação

**Dentro do escopo** (o que você deve testar):
- A aplicação web em `http://localhost:8080`
- A API em `http://localhost:8080/api`
- O código-fonte deste repositório (é um teste **caixa-branca**: leia o código!)

**Fora do escopo** (não vale e não é necessário):
- Atacar o Docker, o host ou a rede
- Ler as flags direto do banco de dados ou de dentro dos containers
- O arquivo `backend/src/ctf/` — é o módulo que gera as flags da prova, não é uma vulnerabilidade
- Ataques de negação de serviço (DoS)

> A flag só conta se a **exploração correspondente estiver documentada no relatório**. Achar a string de outro jeito não vale.

---

## O que entregar

Um **relatório técnico de pentest em PDF**, seguindo o modelo em [`docs/modelo-relatorio.md`](docs/modelo-relatorio.md).

Para **cada uma das 4 vulnerabilidades**, o relatório deve conter:

| Item | Descrição |
|---|---|
| Título e severidade | Nome do problema e classificação (CVSS) |
| Classificação | OWASP Top 10 e CWE |
| Localização | Endpoint e arquivo/linha no código-fonte |
| Reprodução | Passo a passo com evidências (prints, requisições do Burp/ZAP) |
| A flag | A string `SENAC{...}` recuperada |
| Impacto | O que um atacante conseguiria fazer |
| Recomendação | Como corrigir: o que mudar, onde e como validar — **não é preciso alterar o código**, apenas explicar |

Critérios de correção em [`docs/rubrica.md`](docs/rubrica.md).

**Entrega:** envie o PDF pela tarefa no **Teams**, no formato `matricula_nome.pdf`.

Bom trabalho.