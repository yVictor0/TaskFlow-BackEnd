const bcrypt = require('bcrypt');
const usuarioModel = require('./usuarios.model');

const usuariosService = {
  async listar() {
    return await usuarioModel.listar();
  },

  async buscarPorId(id) {
    const usuario = await usuarioModel.buscar(id);
    if (!usuario) {
      const erro = new Error('Usuário não encontrado');
      erro.status = 404;
      throw erro;
    }
    return usuario;
  },

  async criar({ nome, email, senha }) {
    if (!nome || !String(nome).trim()) {
      const erro = new Error('O nome é obrigatório');
      erro.status = 400;
      throw erro;
    }

    if (!email || !String(email).trim()) {
      const erro = new Error('O e-mail é obrigatório');
      erro.status = 400;
      throw erro;
    }

    if (!senha) {
      const erro = new Error('A senha é obrigatória');
      erro.status = 400;
      throw erro;
    }

    const usuarioExistente = await usuarioModel.buscarPorEmail(String(email).trim());
    if (usuarioExistente) {
      const erro = new Error('Este e-mail já está em uso');
      erro.status = 409;
      throw erro;
    }

    const senha_hash = await bcrypt.hash(String(senha), 10);

    // Se no seu schema.prisma a coluna se chamar apenas "senha", troque para: { nome, email, senha: senha_hash }
    return await usuarioModel.adicionar({
      nome: String(nome).trim(),
      email: String(email).trim(),
      senha_hash
    });
  },

  async atualizar(id, { nome, email, senha }) {
    const usuarioExistente = await usuarioModel.buscar(id);
    if (!usuarioExistente) {
      const erro = new Error('Usuário não encontrado');
      erro.status = 404;
      throw erro;
    }

    const dadosAtualizacao = {};

    if (nome !== undefined) {
      if (!String(nome).trim()) {
        const erro = new Error('O nome não pode ficar vazio');
        erro.status = 400;
        throw erro;
      }
      dadosAtualizacao.nome = String(nome).trim();
    }

    if (email !== undefined) {
      const emailLimpo = String(email).trim();
      if (!emailLimpo) {
        const erro = new Error('O e-mail não pode ficar vazio');
        erro.status = 400;
        throw erro;
      }
      if (emailLimpo !== usuarioExistente.email) {
        const emailEmUso = await usuarioModel.buscarPorEmail(emailLimpo);
        if (emailEmUso) {
          const erro = new Error('Este e-mail já está em uso');
          erro.status = 409;
          throw erro;
        }
      }
      dadosAtualizacao.email = emailLimpo;
    }

    if (senha) {
      dadosAtualizacao.senha_hash = await bcrypt.hash(String(senha), 10);
    }

    return await usuarioModel.atualizar(id, dadosAtualizacao);
  },

  async excluir(id) {
    const usuarioExistente = await usuarioModel.buscar(id);
    if (!usuarioExistente) {
      const erro = new Error('Usuário não encontrado');
      erro.status = 404;
      throw erro;
    }

    return await usuarioModel.remover(id);
  }
};

module.exports = usuariosService;