const prisma = require('../../database/prisma');

const client = prisma.default || prisma;

const prioridadeModel = {
  async listar() {
    return await client.prioridades.findMany({
      where: { ativo: true },
      select: { 
        id: true, 
        descricao: true,
        cor: true // Remova esta linha caso sua tabela 'prioridades' não tenha a coluna 'cor'
      },
      orderBy: { id: 'asc' }
    });
  }
};

module.exports = prioridadeModel;