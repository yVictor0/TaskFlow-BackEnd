const prisma = require('../../database/prisma');

const client = prisma.default || prisma;

const projetosModel = {
  async listar() {
    return await client.projetos.findMany({
      orderBy: { id: 'asc' }
    });
  },

  async buscar(id) {
    return await client.projetos.findUnique({
      where: { id: Number(id) }
    });
  },

  async adicionar({ nome, descricao, usuario_id }) {
    return await client.projetos.create({
      data: {
        nome,
        descricao: descricao || null,
        usuario_id: Number(usuario_id)
      }
    });
  },

  async atualizar(id, dados) {
    try {
      return await client.projetos.update({
        where: { id: Number(id) },
        data: dados
      });
    } catch (error) {
      if (error.code === 'P2025') return null;
      throw error;
    }
  },

  async remover(id) {
    try {
      return await client.projetos.delete({
        where: { id: Number(id) }
      });
    } catch (error) {
      if (error.code === 'P2025') return null;
      throw error;
    }
  }
};

module.exports = projetosModel;