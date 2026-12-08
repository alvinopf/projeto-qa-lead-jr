// Comandos customizados do projeto CBV e-Volleyball (Vôlei de Praia)

/**
 * Aguarda o carregamento das traduções AngularJS e fecha o modal de Aviso inicial caso apareça.
 */
Cypress.Commands.add('aguardarPagina', () => {
  cy.get('#btnEntrar').should('be.visible').and('not.contain.text', 'label.');
  cy.get('body').then(($body) => {
    const $okBtn = $body.find('.modal.show button:contains("OK"):visible');
    if ($okBtn.length > 0) {
      cy.wrap($okBtn.first()).click();
      cy.get('.modal-backdrop').should('not.exist');
    }
  });
});

/**
 * Abre o seletor de categoria/gênero na barra superior e seleciona o gênero desejado
 * mantendo o campeonato principal (ou escolhendo uma categoria específica).
 */
// Índice por gênero: 0 = Adulto, 1 = Sub-21, 2 = Sub-19.
Cypress.Commands.add('selecionarCategoria', (genero, index = 0) => {
  cy.get('header .nav-item.dropdown.arrow, nav .nav-item.dropdown.arrow')
    .first()
    .find('.dropdown-toggle')
    .click();

  cy.get('header .nav-item.dropdown.arrow, nav .nav-item.dropdown.arrow')
    .first()
    .find('.dropdown-menu li.dropdown-item')
    .filter(`:contains("${genero}")`)
    .eq(index)
    .should('be.visible')
    .click();
});

/**
 * Acessa a tela de Tabelas pelo menu principal a partir da Home.
 */
Cypress.Commands.add('abrirTabelasPeloMenu', () => {
  cy.visit('/#!/index');
  cy.aguardarPagina();
  cy.contains('a.nav-link', 'Tabelas').click();
  cy.url().should('include', '#!/tabelas');
});
