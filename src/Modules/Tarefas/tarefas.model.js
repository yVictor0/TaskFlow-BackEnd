const prisma = require('../../database/prisma');

const client = prisma.default || prisma;

const incluirNomes = {
  projetos: { select: { nome: true } },
  usuarios: { select: { nome: true } },
  prioridades: { select: { descricao: true, cor: true } },
};

function formatarTarefa(tarefa) {
  if (!tarefa) return null;

  const { projetos, usuarios, prioridades, ...resto } = tarefa;

  return {
    ...resto,
    projeto: projetos?.nome || null,
    usuario: usuarios?.nome || null,
    prioridade_nome: prioridades?.descricao || null,
    prioridade_cor: prioridades?.cor || null,
  };
}

const tarefasModel = {
  async listar(usuario_id) {
    const lista = await client.tarefas.findMany({
      where: usuario_id ? { usuario_id: Number(usuario_id) } : undefined,
      include: incluirNomes,
      orderBy: { id: 'asc' },
    });
    return lista.map(formatarTarefa);
  },

  async buscar(id) {
    const tarefa = await client.tarefas.findUnique({
      where: { id: Number(id) },
      include: incluirNomes,
    });

    return formatarTarefa(tarefa);
  },

  async criar(dados) {
    const {
      texto,
      coluna = 'todo',
      ordem = 0,
      usuario_id,
      prioridade_id = 1,
      projeto_id = null,
      cidade = null,
      cep = null,
    } = dados;

    const novaTarefa = await client.tarefas.create({
      data: {
        texto,
        coluna,
        ordem,
        usuario_id,
        prioridade_id,
        projeto_id,
        cidade,
        cep,
      },
      include: incluirNomes,
    });

    return formatarTarefa(novaTarefa);
  },

  async atualizar(id, dados) {
    const {
      texto,
      coluna,
      ordem,
      usuario_id,
      prioridade_id,
      projeto_id,
      cidade,
      cep,
      concluida,
      concluida_em,
    } = dados;

    const tarefaAtualizada = await client.tarefas.update({
      where: { id: Number(id) },
      data: {
        ...(texto !== undefined && { texto }),
        ...(coluna !== undefined && { coluna }),
        ...(ordem !== undefined && { ordem }),
        ...(usuario_id !== undefined && { usuario_id }),
        ...(prioridade_id !== undefined && { prioridade_id }),
        ...(projeto_id !== undefined && { projeto_id }),
        ...(cidade !== undefined && { cidade }),
        ...(cep !== undefined && { cep }),
        ...(concluida !== undefined && { concluida }),
        ...(concluida_em !== undefined && { concluida_em }),
      },
      include: incluirNomes,
    });

    return formatarTarefa(tarefaAtualizada);
  },

  async deletar(id) {
    const tarefaDeletada = await client.tarefas.delete({
      where: { id: Number(id) },
    });

    return tarefaDeletada;
  },
};

module.exports = tarefasModel;