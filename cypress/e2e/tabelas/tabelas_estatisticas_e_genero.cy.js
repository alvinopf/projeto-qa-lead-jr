/// <reference types="cypress" />

describe('Tabelas de Jogos — Estatísticas da Partida e Alternância de Gênero', () => {
  beforeEach(() => {
    cy.visit('/#!/tabelas');
    cy.aguardarPagina();
    cy.get('ui-view').should('contain.text', 'Jogo');
  });

  context('Modal de estatísticas da partida', () => {
    it('CT10 - Deve abrir o modal de Estatística de um jogo e alternar entre as abas Jogo e Atleta', () => {
      cy.get('ui-view a[data-target="#statsPontosModal"]:visible')
        .first()
        .scrollIntoView()
        .click();

      cy.get('button[ng-click*="abaVisualizacao = \'atletes\'"]')
        .should('be.visible')
        .and('contain.text', 'Atleta')
        .click()
        .should('have.class', 'btn-success');

      cy.get('button[ng-click*="abaVisualizacao = \'match\'"]')
        .should('be.visible')
        .and('contain.text', 'Jogo')
        .click()
        .should('have.class', 'btn-success');
    });

    it('CT11 - Deve alternar entre os fundamentos técnicos na visão de estatísticas da partida', () => {
      cy.get('ui-view a[data-target="#statsPontosModal"]:visible')
        .first()
        .scrollIntoView()
        .click();

      cy.get('#statsPontosModal button[ng-click*="atletes"]').click();
      cy.contains('#statsPontosModal a', 'Pontuação').scrollIntoView().click();
      cy.contains('#statsPontosModal a', 'Pontuação').parents('li').should('have.class', 'selecionado');

      cy.contains('#statsPontosModal a', 'Ataque').scrollIntoView().click();
      cy.contains('#statsPontosModal a', 'Ataque').parents('li').should('have.class', 'selecionado');

      cy.contains('#statsPontosModal a', 'Bloqueio').scrollIntoView().click();
      cy.contains('#statsPontosModal a', 'Bloqueio').parents('li').should('have.class', 'selecionado');

      cy.contains('#statsPontosModal a', 'Saque').scrollIntoView().click();
      cy.contains('#statsPontosModal a', 'Saque').parents('li').should('have.class', 'selecionado');

      cy.contains('#statsPontosModal a', 'Recepção').scrollIntoView().click();
      cy.contains('#statsPontosModal a', 'Recepção').parents('li').should('have.class', 'selecionado');

      cy.contains('#statsPontosModal a', 'Defesa').scrollIntoView().click();
      cy.contains('#statsPontosModal a', 'Defesa').parents('li').should('have.class', 'selecionado');

      cy.get('a[ng-click*="setSelecionado = tabelasController.jogoStats"]:visible')
        .contains('Totais')
        .click()
        .should('have.class', 'active');
    });
  });

  context('Alternância de gênero nas tabelas', () => {
    it('CT12 - Deve alternar a visualização das tabelas para a categoria Feminino', () => {
      cy.selecionarCategoria('Feminino', 0);

      cy.get('ui-view')
        .should('contain.text', 'Tabelas - Feminino')
        .and('contain.text', 'Jogo');
    });
  });
});
