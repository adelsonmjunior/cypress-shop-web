/// <reference types="cypress" />
import commumPages from "../support/pages/commum_pages";
import loginPage from "../support/pages/login_page";

describe("Login", () => {
  beforeEach(() => {
    commumPages.acessarLogin();
  });

  it("Campo email em branco", () => {
    loginPage.clicarBotaoCadastrar();
    loginPage.validarMensagemDeErro("E-mail inválido.");
  });

  it("Campo email inválido", () => {
    loginPage.preencherCampoEmail("emailinvalido");
    loginPage.clicarBotaoCadastrar();
    loginPage.validarMensagemDeErro("E-mail inválido.");
  });
  it("Campo senha em branco", () => {
    loginPage.preencherCampoEmail("adelsonjunior@example.com");
    loginPage.clicarBotaoCadastrar();
    loginPage.validarMensagemDeErro("Senha inválida.");
  });

  it("Campo senha inválida", () => {
    loginPage.preencherCampoEmail("adelsonjunior@example.com");
    loginPage.preencherCampoSenha("123");
    loginPage.clicarBotaoCadastrar();
    loginPage.validarMensagemDeErro("Senha inválida.");
  });

  it("Deve fazer login com sucesso", () => {
    loginPage.preencherCampoEmail("adelsonjunior@example.com");
    loginPage.preencherCampoSenha("123456");
    loginPage.clicarBotaoCadastrar();
    loginPage.validarLoginComSucesso();
  });
});
