/// <reference types="cypress" />

describe('Tabelas de Jogos — Navegação, Filtros e Fases', () => {
  context('Acesso e filtros de temporada e etapa', () => {
    it('CT07 - Deve acessar a tela de Tabelas pelo menu principal e exibir filtros e jogos', () => {
      cy.abrirTabelasPeloMenu();

      cy.get('ui-view').should('contain.text', 'Tabelas -');
      cy.get('select[ng-model="tabelasController.temporada"]').should('be.visible');
      cy.get('select[ng-model="tabelasController.etapa"]').should('be.visible');
      cy.get('ui-view').should('contain.text', 'Jogo');
    });

    it('CT08 - Deve listar opções válidas de etapa e atualizar os jogos ao trocar a etapa selecionada', () => {
      cy.visit('/#!/tabelas');
      cy.aguardarPagina();

      cy.get('select[ng-model="tabelasController.etapa"] option')
        .should('have.length.greaterThan', 1)
        .then(($options) => {
          const secondValue = $options.eq(1).val();
          const secondText = $options.eq(1).text().trim();

          cy.get('select[ng-model="tabelasController.etapa"]').select(secondValue);
          cy.get('ui-view').should('contain.text', secondText.split(' - ')[0]);
        });
    });
  });

  context('Navegação entre fases da etapa', () => {
    it('CT09 - Deve navegar entre os slides de fases da etapa selecionada', () => {
      cy.visit('/#!/tabelas');
      cy.aguardarPagina();
      cy.get('ui-view').should('contain.text', 'Jogo');

      cy.get('ui-view h4.text-center').invoke('text').then((faseAnterior) => {
        cy.get('ui-view [ng-click*="Slide"]:visible').first().click();
        cy.get('ui-view h4.text-center').should('not.have.text', faseAnterior);
      });

      cy.get('ui-view').should('contain.text', 'Jogo');
    });
  });
});
