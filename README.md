# Projeto QA Lead Jr — Marco VA02 (Cypress E2E)

Projeto de automação de testes End-to-End (E2E) desenvolvido para o desafio **Marco VA02 — Seleção Técnica Final (QA Lead Junior)** da disciplina de **Quality Assurance** (curso de Sistemas para Internet — P5).

---

## Sistema Alvo

* **Aplicação:** Portal CBV e-Volleyball (Confederação Brasileira de Voleibol — Vôlei de Praia)
* **URL:** <https://evolleyball.cbv.com.br/>
* **Repositório:** <https://github.com/alvinopf/projeto-qa-lead-jr.git>

## Equipe

| Integrante | Funcionalidade Principal | Quantidade de Testes (`it`) |
|---|---|---|
| **Alvino Pedrosa Ferreira** | Ranking do Vôlei de Praia (`#!/ranking-praia`) | 6 testes (`CT01` a `CT06`) |
| **Daniela Carvalho Melo Pedrosa Ferreira** | Tabelas de Jogos (`#!/tabelas`) | 6 testes (`CT07` a `CT12`) |
| **Total** | **2 funcionalidades reais** | **12 testes (`it`)** |

---

## Escopo e Regras de Negócio Levantadas

### Funcionalidade 1 — Ranking do Vôlei de Praia (`#!/ranking-praia`)

* **RN01 — Exibição ordenada no modo Individual:** Por padrão, o ranking exibe a classificação da temporada no modo `Individual` com as colunas `Rnk`, `Registro`, `Atleta`, `Pts` e `Federação`, iniciando pela posição `1º`.
* **RN02 — Visualização por Duplas:** Ao selecionar `Duplas` no seletor `Visualização`, a tabela deve reorganizar suas colunas para `Rkn`, `Atleta / Federação`, `Registro` e `Pts`.
* **RN03 — Visualização por Federação:** Na categoria **Sub-19 Masculino**, que oferece essa opção, ao selecionar `Federação` no seletor `Visualização`, o ranking deve consolidar a pontuação estadual exibindo `Rnk`, `Federação`, `Sigla` e `Pts`.
* **RN04 — Detalhamento de pontuação por etapas:** Ao clicar sobre uma linha do ranking individual, o sistema deve expandir o histórico de etapas pontuadas pelo atleta (`Etapa`, `Pts` e `Data`), permitindo recolhê-lo em seguida.
* **RN05 — Segmentação por gênero:** A troca de gênero no seletor superior (`Masculino` ↔ `Feminino`) deve atualizar o título para a categoria selecionada e recarregar os respectivos atletas ranqueados.
* **RN06 — Segmentação por categoria/campeonato:** A seleção de outra categoria no seletor superior deve atualizar a competição exibida no cabeçalho e os dados do ranking correspondente.

### Funcionalidade 2 — Tabelas de Jogos (`#!/tabelas`)

* **RN07 — Acesso integrado e filtros da competição:** O acesso via menu principal (`Tabelas`) deve exibir o título da etapa atual, os filtros `Temporada` e `Etapa` e os cards das partidas programadas/realizadas.
* **RN08 — Filtro por Etapa:** Ao alterar a opção selecionada no campo `Etapa`, a tela deve atualizar o cabeçalho e carregar os jogos correspondentes à etapa escolhida.
* **RN09 — Navegação entre fases da competição:** Os controles de navegação de slide (`avancarSlide` / `voltarSlide`) devem permitir percorrer as fases disponíveis da etapa (ex.: Final, Semifinal, etc.).
* **RN10 — Modal de Estatísticas (Visão Jogo e Atleta):** Ao acionar o link `Estatística` de um jogo com estatísticas disponíveis, o modal deve exibir os dados estatísticos e permitir alternar entre as abas `Jogo` e `Atleta`.
* **RN11 — Filtro de fundamentos técnicos e totais:** Na aba `Atleta` das estatísticas da partida, o usuário deve conseguir alternar entre os fundamentos (`Pontuação`, `Ataque`, `Bloqueio`, `Saque`, `Recepção` e `Defesa`) e a aba `Totais`.
* **RN12 — Alternância de gênero nas Tabelas:** A troca para `Feminino` no seletor superior deve atualizar a visão das tabelas para `"Tabelas - Feminino"` mantendo a listagem de jogos ativa.

---

## Mapeamento dos Casos de Teste

| ID | Regra | Cenário (O que está sendo testado) | Resultado Esperado | Spec | Responsável |
|---|---|---|---|---|---|
| **CT01** | RN01 | Exibição inicial do Ranking Masculino no modo `Individual` | Colunas `Rnk`, `Registro`, `Atleta`, `Pts`, `Federação` visíveis e líder em `1º` | `ranking_visualizacao.cy.js` | Alvino |
| **CT02** | RN02 | Troca do seletor `Visualização` para `Duplas` | Colunas atualizadas para `Rkn`, `Atleta / Federação`, `Registro`, `Pts` com linhas carregadas | `ranking_visualizacao.cy.js` | Alvino |
| **CT03** | RN03 | Seleção de Sub-19 Masculino e troca de `Visualização` para `Federação` | Colunas atualizadas para `Rnk`, `Federação`, `Sigla`, `Pts` com estados ranqueados | `ranking_visualizacao.cy.js` | Alvino |
| **CT04** | RN04 | Clique na linha de atleta para expandir histórico de etapas | Subtabela exibida com colunas `Etapa`, `Pts` e `Data` | `ranking_detalhes_e_filtros.cy.js` | Alvino |
| **CT05** | RN05 | Troca de gênero para `Feminino` pelo seletor do cabeçalho | Título atualizado para `Ranking da Temporada Feminino` com tabela carregada | `ranking_detalhes_e_filtros.cy.js` | Alvino |
| **CT06** | RN06 | Troca para Sub-21 Masculino no seletor superior | Título e tabela atualizados para a nova categoria selecionada | `ranking_detalhes_e_filtros.cy.js` | Alvino |
| **CT07** | RN07 | Acesso à tela de `Tabelas` pelo menu principal da Home | Redirecionamento para `#!/tabelas` com filtros `Temporada`, `Etapa` e cards de `Jogo` | `tabelas_filtros_e_fases.cy.js` | Daniela |
| **CT08** | RN08 | Alteração do filtro `Etapa` no seletor da página | Cabeçalho e confrontos atualizados conforme a etapa selecionada | `tabelas_filtros_e_fases.cy.js` | Daniela |
| **CT09** | RN09 | Navegação entre slides de fases da competição | Transição de fase executada mantendo a estrutura de jogos visível | `tabelas_filtros_e_fases.cy.js` | Daniela |
| **CT10** | RN10 | Abertura do modal pelo link `Estatística` e alternância entre `Atleta` e `Jogo` | Modal aberto com troca funcional entre as duas abas de visualização | `tabelas_estatisticas_e_genero.cy.js` | Daniela |
| **CT11** | RN11 | Alternância entre fundamentos técnicos e aba `Totais` nas estatísticas | Fundamentos `Pontuação`, `Ataque`, `Bloqueio`, `Saque`, `Recepção`, `Defesa` e `Totais` selecionáveis sem erros | `tabelas_estatisticas_e_genero.cy.js` | Daniela |
| **CT12** | RN12 | Troca de gênero para `Feminino` na tela de Tabelas | Título atualizado para `Tabelas - Feminino` com jogos carregados | `tabelas_estatisticas_e_genero.cy.js` | Daniela |

---

## Arquitetura do Projeto e Boas Práticas

```text
ProjetoQALeadJr/
├── cypress/
│   ├── e2e/
│   │   ├── ranking/
│   │   │   ├── ranking_visualizacao.cy.js
│   │   │   └── ranking_detalhes_e_filtros.cy.js
│   │   └── tabelas/
│   │       ├── tabelas_filtros_e_fases.cy.js
│   │       └── tabelas_estatisticas_e_genero.cy.js
│   ├── cenarios/
│   │   ├── cenarios_ranking.txt
│   │   └── cenarios_tabelas.txt
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── cypress.config.js
├── package.json
└── README.md
```

* **Framework puro:** Mocha nativo com `describe`, `context`, `beforeEach` e `it`.
* **Zero esperas fixas:** Não há uso de `cy.wait(tempoFixo)`; toda sincronização usa o *retry* nativo do Cypress com asserções `.should(...)`.
* **Seletores inteligentes:** Uso de IDs (`#btnEntrar`), modelos AngularJS específicos (`select[ng-model="..."]`, `[ng-click*="..."]`) e navegação semântica.
* **Reutilização simples:** três comandos em [cypress/support/commands.js](cypress/support/commands.js): `aguardarPagina`, `selecionarCategoria` e `abrirTabelasPeloMenu`. Os textos esperados ficam diretamente nos testes, sem fixtures ou geração de testes por laços.
* **Cenários planejados:** [Ranking](cypress/cenarios/cenarios_ranking.txt) e [Tabelas](cypress/cenarios/cenarios_tabelas.txt) descrevem ações e resultados esperados de CT01 a CT12. São documentação de planejamento; o Cypress executa os arquivos `.cy.js`.

---

## Como Instalar e Executar Localmente

### Pré-requisitos

* **Node.js** 24 (ambiente utilizado: v24.14.0)
* **npm**
* Conexão com a internet (o sistema alvo é o portal público `https://evolleyball.cbv.com.br/`)

### 1. Clonar o repositório e instalar as dependências

```bash
git clone https://github.com/alvinopf/projeto-qa-lead-jr.git
cd projeto-qa-lead-jr
npm install
```

### 2. Executar os testes pela interface gráfica do Cypress (`cypress open`)

```bash
npx cypress open
```

1. Selecione **E2E Testing**.
2. Escolha o navegador (Firefox ou Electron) e clique em **Start E2E Testing**.
3. Execute as specs dentro das pastas `ranking/` e `tabelas/`.

### 3. Executar os testes em modo headless (`cypress run`)

```bash
npx cypress run
```

Ou utilizando o script configurado no `package.json`:

```bash
npm test
```