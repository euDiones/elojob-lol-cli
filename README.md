# Elo Job LoL CLI

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)
![Interface](https://img.shields.io/badge/Interface-CLI-black)
![Persistência](https://img.shields.io/badge/Persistência-Arquivo%20TXT-blue)
![Projeto](https://img.shields.io/badge/Projeto-Acadêmico-orange)
![Licença](https://img.shields.io/badge/Licença-MIT-green)

> **Aviso:** este é um **projeto acadêmico** desenvolvido para fins educacionais no curso de **Análise e Desenvolvimento de Sistemas** do **uniSenac Pelotas**. Trata-se de um sistema **fictício**. Não há venda real de serviços, nem qualquer vínculo com a Riot Games. *League of Legends* e seus emblemas pertencem à Riot Games, Inc.

---

## Sobre o projeto

O **Elo Job LoL CLI** é um gerenciador de serviços de "Elo Job" de *League of Legends* executado inteiramente pelo terminal. Ele permite cadastrar, consultar, atualizar e remover serviços de boost de elo, cobrindo a faixa do **Bronze IV ao Diamante IV**.

Os dados são salvos em um arquivo texto delimitado (`elojob.txt`), e o sistema ainda gera uma página web com tema escuro (`elojob.html`) que exibe os emblemas de cada elo.

## Funcionalidades

- **CRUD completo** via terminal com a biblioteca `prompt-sync`:
  - Criar novos serviços
  - Listar todos os serviços
  - Atualizar serviços existentes
  - Excluir serviços
- **Persistência em arquivo texto** (`elojob.txt`) usando o módulo nativo `fs`
- **Filtro de busca por Elo** (Bronze, Prata, Ouro, Platina, Esmeralda e Diamante)
- **Relatório de estatísticas:**
  - Preço médio dos serviços
  - Contagem de serviços por elo
- **Exportação para HTML** (`elojob.html`) com tema escuro, exibindo fotos/emblemas dos elos via link (URL)

## Modelo de dados

Cada serviço cadastrado possui os seguintes atributos:

| Campo | Tipo | Descrição | Exemplo |
|---|---|---|---|
| `produto` | `string` | Nome do serviço ofertado | `Elo Job Bronze → Prata` |
| `elo` | `string` | Elo do serviço | `Bronze` |
| `divisao` | `string` | Divisão dentro do elo (I a IV) | `IV` |
| `preco` | `number` | Preço do serviço em reais (R$) | `49.90` |
| `tempoEstimado` | `string` | Prazo estimado de conclusão | `3 dias` |
| `foto` | `string` | URL da imagem/emblema do elo | `https://exemplo.com/bronze.png` |

### Formato no arquivo `elojob.txt`

Cada linha representa um serviço, com os campos separados por um delimitador (ponto e vírgula):

```
produto;elo;divisao;preco;tempoEstimado;foto
```

## Tecnologias utilizadas

- [Node.js](https://nodejs.org/)
- [prompt-sync](https://www.npmjs.com/package/prompt-sync) para entrada de dados no terminal
- `fs` (módulo nativo) para leitura e escrita de arquivos
- HTML5 + CSS3 para a página exportada

## Pré-requisitos

- [Node.js](https://nodejs.org/) versão 18 ou superior
- npm (já incluso na instalação do Node.js)
- [Git](https://git-scm.com/) (opcional, para clonar o repositório)

## Como executar

**1. Clone o repositório:**

```bash
git clone https://github.com/euDiones/elojob-lol-cli.git
```

**2. Acesse a pasta do projeto:**

```bash
cd elojob-lol-cli
```

**3. Instale as dependências:**

```bash
npm install
```

**4. Execute o sistema:**

```bash
node index.js
```

Ou, caso exista o script `start` no `package.json`:

```bash
npm start
```

> **Obs.:** ajuste o nome do arquivo principal (`index.js`) caso o seu ponto de entrada tenha outro nome.

## Exemplo de uso

Ao iniciar, o sistema exibe um menu semelhante a este:

```
===== ELO JOB LoL - GERENCIADOR =====
1 - Cadastrar serviço
2 - Listar serviços
3 - Atualizar serviço
4 - Excluir serviço
5 - Filtrar por Elo
6 - Relatório de estatísticas
7 - Exportar para HTML
0 - Sair
Escolha uma opção:
```

## Estrutura de pastas

```
elojob-lol-cli/
├── index.js          # Arquivo principal (menu e lógica do CLI)
├── elojob.txt        # Banco de dados em texto delimitado (gerado/atualizado pelo sistema)
├── elojob.html       # Página web exportada com tema escuro (gerada pelo sistema)
├── package.json      # Metadados e dependências do projeto
├── package-lock.json
├── node_modules/     # Dependências instaladas (ignorado pelo Git)
└── README.md         # Documentação do projeto
```

## Página web exportada

Ao escolher a opção de exportação, o sistema gera o arquivo `elojob.html` na raiz do projeto. Basta abri-lo em qualquer navegador para visualizar os serviços cadastrados em um layout de **tema escuro**, com o emblema de cada elo carregado a partir da URL informada no campo `foto`.

## Possíveis melhorias futuras

- Validação mais robusta dos dados de entrada
- Busca por faixa de preço
- Ordenação de resultados (por preço, elo ou tempo)
- Migração da persistência para JSON ou banco de dados (SQLite)
- Testes automatizados

## Autor

**Diones Gaya Ângelo**
Estudante de Análise e Desenvolvimento de Sistemas, uniSenac Pelotas

GitHub: [@euDiones](https://github.com/euDiones)

## Licença

Este projeto está sob a licença **MIT**. Consulte o arquivo `LICENSE` para mais detalhes.

---

<p align="center">Desenvolvido com 💙 para fins acadêmicos no uniSenac Pelotas.</p>
