/// <reference types="cypress" />

describe('Ranking do Vôlei de Praia — Modos de Visualização', () => {
  beforeEach(() => {
    cy.visit('/#!/ranking-praia');
    cy.aguardarPagina();
    cy.get('table tbody tr').should('have.length.greaterThan', 0);
  });

  context('Exibição padrão e troca de visualização da tabela', () => {
    it('CT01 - Deve exibir o Ranking Masculino no modo Individual com colunas oficiais e líder em 1º', () => {
      cy.url().should('include', '#!/ranking-praia');
      cy.get('ui-view').should('contain.text', 'Ranking da Temporada');

      cy.get('#individual').should('be.visible');
      cy.get('#individual thead').first()
        .should('contain.text', 'Rnk')
        .and('contain.text', 'Registro')
        .and('contain.text', 'Atleta')
        .and('contain.text', 'Pts')
        .and('contain.text', 'Federação');

      cy.get('ui-view table:visible tbody tr')
        .first()
        .should('contain.text', '1º');
    });

    it('CT02 - Deve alternar a visualização do ranking para o modo Duplas', () => {
      cy.get('select[ng-model="rankingPraiaController.visualizacao"]')
        .should('be.visible')
        .select('Duplas');

      cy.get('#duplas').should('be.visible');
      cy.get('#duplas thead').first()
        .should('contain.text', 'Rkn')
        .and('contain.text', 'Atleta / Federação')
        .and('contain.text', 'Registro')
        .and('contain.text', 'Pts');

      cy.get('ui-view table:visible tbody tr')
        .should('have.length.greaterThan', 0)
        .first()
        .should('contain.text', '1º');
    });

    it('CT03 - Deve alternar a visualização do ranking para o modo Federação', () => {
      // A categoria Adulta não oferece ranking por Federação. Usamos o Sub-19.
      cy.selecionarCategoria('Masculino', 2);
      cy.get('ui-view').should('contain.text', 'SUB-19');
      cy.get('select[ng-model="rankingPraiaController.visualizacao"]')
        .should('be.visible')
        .select('Federação');

      cy.get('#entidade').should('be.visible');
      cy.get('#entidade thead').first()
        .should('contain.text', 'Rnk')
        .and('contain.text', 'Federação')
        .and('contain.text', 'Sigla')
        .and('contain.text', 'Pts');

      cy.get('#entidade tbody tr')
        .should('have.length.greaterThan', 0)
        .first()
        .should('contain.text', '1º');
    });
  });
});
