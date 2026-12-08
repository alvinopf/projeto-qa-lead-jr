/// <reference types="cypress" />

describe('Ranking do Vôlei de Praia — Detalhamento e Filtros de Categoria', () => {
  beforeEach(() => {
    cy.visit('/#!/ranking-praia');
    cy.aguardarPagina();
    cy.get('table tbody tr').should('have.length.greaterThan', 0);
  });

  context('Detalhamento de pontuação por etapas', () => {
    it('CT04 - Deve expandir o histórico de etapas do atleta ao clicar na linha do ranking', () => {
      cy.get('tr[ng-click*="jogador.class"]')
        .first()
        .scrollIntoView()
        .click();

      cy.get('ui-view table:visible tbody table')
        .first()
        .should('be.visible')
        .and('contain.text', 'Etapa')
        .and('contain.text', 'Pts')
        .and('contain.text', 'Data');

      cy.get('tr[ng-click*="jogador.class"]')
        .first()
        .click();

      cy.get('#individual tbody table').first().should('not.be.visible');
    });
  });

  context('Filtros de gênero e categoria no cabeçalho', () => {
    it('CT05 - Deve alternar o ranking para a categoria Feminino pelo seletor superior', () => {
      cy.selecionarCategoria('Feminino', 0);

      cy.get('ui-view')
        .should('contain.text', 'Ranking da Temporada Feminino')
        .find('table:visible tbody tr')
        .should('have.length.greaterThan', 0);
    });

    it('CT06 - Deve alternar entre diferentes categorias/campeonatos disponíveis no seletor superior', () => {
      cy.selecionarCategoria('Masculino', 1);

      cy.get('ui-view')
        .should('contain.text', 'Ranking da Temporada Masculino')
        .and('contain.text', 'SUB-21')
        .find('table:visible tbody tr')
        .should('have.length.greaterThan', 0);
    });
  });
});
