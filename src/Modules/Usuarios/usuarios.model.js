const prisma = require('../../database/prisma.js');

const client = prisma.default || prisma;

// Campos seguros para retornar nas respostas da API (sem expor a senha)
const camposSeguros = {
  id: true,
  nome: true,
  email: true
};

const usuarioModel = {
  // Mantemos sem o 'select' aqui caso você precise validar o senha_hash no login
  async buscarPorEmail(email) {
    return await client.usuarios.findUnique({
      where: { email }
    });
  },

  async listar() {
    return await client.usuarios.findMany({
      select: camposSeguros
    });
  },

  async buscar(id) {
    return await client.usuarios.findUnique({
      where: { id: Number(id) },
      select: camposSeguros
    });
  },

  async adicionar(dados) {
    return await client.usuarios.create({
      data: dados,
      select: camposSeguros
    });
  },

  async atualizar(id, dados) {
    return await client.usuarios.update({
      where: { id: Number(id) },
      data: dados,
      select: camposSeguros
    });
  },

  async remover(id) {
    return await client.usuarios.delete({
      where: { id: Number(id) },
      select: camposSeguros
    });
  }
};

module.exports = usuarioModel;