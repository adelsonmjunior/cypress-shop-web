/// <reference types="cypress" />

export default {
  clicarBotaoCadastrar() {
    cy.get("#btnRegister").click();
  },

  validarMensagemDeErro(mensagem) {
    cy.get("#errorMessageFirstName")
      .should("be.visible")
      .should("contain.text", mensagem);
  },
  preencherCampoNome(nome) {
    cy.get("#user").type(nome);
  },
  preencherCampoEmail(email) {
    cy.get("#email").type(email);
  },
  preencherCampoSenha(senha) {
    cy.get("#password").type(senha);
  },
  validarCadastroComSucesso() {
    cy.get("#swal2-title")
      .should("be.visible")
      .should("contain.text", "Cadastro realizado!");
  },
};
