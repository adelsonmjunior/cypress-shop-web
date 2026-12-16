/// <reference types="cypress" />
import commumPages from "../support/pages/commum_pages";
import cadastroUsuariosPage from "../support/pages/cadastro_usuarios_page";
describe("Cadastro de usuário", () => {
  beforeEach(() => {
    commumPages.acessarCadastroUsuario();
  });
  it("Campo nome em branco", () => {
    cadastroUsuariosPage.clicarBotaoCadastrar();
    cadastroUsuariosPage.validarMensagemDeErro(
      "O campo nome deve ser prenchido",
    );
  });
  it("Campo email em branco", () => {
    cadastroUsuariosPage.preencherCampoNome("Adelson Junior");
    cadastroUsuariosPage.clicarBotaoCadastrar();
    cadastroUsuariosPage.validarMensagemDeErro(
      "O campo e-mail deve ser prenchido corretamente",
    );
  });
  it("Campo email inválido", () => {
    cadastroUsuariosPage.preencherCampoNome("Adelson Junior");
    cadastroUsuariosPage.preencherCampoEmail("emailinvalido");
    cadastroUsuariosPage.clicarBotaoCadastrar();
    cadastroUsuariosPage.validarMensagemDeErro(
      "O campo e-mail deve ser prenchido corretamente",
    );
  });
  it("Campo senha em branco", () => {
    cadastroUsuariosPage.preencherCampoNome("Adelson Junior");
    cadastroUsuariosPage.preencherCampoEmail("adelson.junior@example.com");
    cadastroUsuariosPage.clicarBotaoCadastrar();
    cadastroUsuariosPage.validarMensagemDeErro(
      "O campo senha deve ter pelo menos 6 dígitos",
    );
  });
  it("Campo senha inválida", () => {
    cadastroUsuariosPage.preencherCampoNome("Adelson Junior");
    cadastroUsuariosPage.preencherCampoEmail("adelson.junior@example.com");
    cadastroUsuariosPage.preencherCampoSenha("123");
    cadastroUsuariosPage.clicarBotaoCadastrar();
    cadastroUsuariosPage.validarMensagemDeErro(
      "O campo senha deve ter pelo menos 6 dígitos",
    );
  });
  it("Deve cadastrar um novo usuário com sucesso", () => {
    cadastroUsuariosPage.preencherCampoNome("Adelson Junior");
    cadastroUsuariosPage.preencherCampoEmail("adelson.junior@example.com");
    cadastroUsuariosPage.preencherCampoSenha("123456");
    cadastroUsuariosPage.clicarBotaoCadastrar();
    cadastroUsuariosPage.validarCadastroComSucesso();
  });
});
