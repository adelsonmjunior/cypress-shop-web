/// <reference types="cypress" />

export default {
  clicarBotaoCadastrar() {
    cy.get("#btnLogin").click();
  },
  validarMensagemDeErro(mensagem) {
    cy.get(".invalid_input")
      .should("be.visible")
      .should("contain.text", mensagem);
  },
  preencherCampoEmail(email) {
    cy.get("#user").type(email);
  },
  preencherCampoSenha(senha) {
    cy.get("#password").type(senha);
  },
  validarLoginComSucesso() {
    cy.get("#swal2-title")
      .should("be.visible")
      .should("contain.text", "Login realizado");
  },
};
