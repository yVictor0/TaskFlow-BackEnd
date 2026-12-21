const tarefasModel = require('./tarefas.model');

const tarefasService = {
  async listar(usuario_id) {
    if (!usuario_id) {
      const erro = new Error('ID do usuário é obrigatório.');
      erro.status = 400;
      throw erro;
    }

    return await tarefasModel.listar(Number(usuario_id));
  },

  async buscar(id) {
    const tarefa = await tarefasModel.buscar(Number(id));
    if (!tarefa) {
      const erro = new Error('Tarefa não encontrada.');
      erro.status = 404;
      throw erro;
    }
    return tarefa;
  },

  async criar(dados, usuarioAutenticadoId) {
    const {
      texto,
      titulo,
      coluna,
      ordem,
      usuario_id,
      usuarioId,
      prioridade_id,
      idprioridade,
      prioridade,
      projeto_id,
    } = dados;

    const textoFinal = (texto || titulo)?.trim();
    const novoUsuarioId = usuario_id || usuarioId || usuarioAutenticadoId;
    const prioridadeFinal = prioridade_id || idprioridade || prioridade || 1;

    if (!textoFinal || !novoUsuarioId) {
      const erro = new Error('Texto e ID do usuário são obrigatórios.');
      erro.status = 400;
      throw erro;
    }

    return await tarefasModel.criar({
      texto: textoFinal,
      coluna: coluna || 'todo',
      ordem: ordem !== undefined ? Number(ordem) : 0,
      usuario_id: Number(novoUsuarioId),
      prioridade_id: Number(prioridadeFinal),
      projeto_id: projeto_id ? Number(projeto_id) : null,
    });
  },

  async atualizar(id, dados) {
    const {
      texto,
      titulo,
      coluna,
      ordem,
      usuario_id,
      usuarioId,
      prioridade_id,
      idprioridade,
      prioridade,
      projeto_id,
      concluida_em,
    } = dados;

    const textoNormalizado = texto !== undefined ? texto : titulo;

    const dadosAtualizados = {
      texto: textoNormalizado !== undefined ? String(textoNormalizado).trim() : undefined,
      coluna,
      ordem: ordem !== undefined ? Number(ordem) : undefined,
      usuario_id: (usuario_id || usuarioId) ? Number(usuario_id || usuarioId) : undefined,
      prioridade_id: (prioridade_id || idprioridade || prioridade)
        ? Number(prioridade_id || idprioridade || prioridade)
        : undefined,
      projeto_id: projeto_id !== undefined ? (projeto_id ? Number(projeto_id) : null) : undefined,
      concluida_em,
    };

    Object.keys(dadosAtualizados).forEach(
      (key) => dadosAtualizados[key] === undefined && delete dadosAtualizados[key]
    );

    try {
      const tarefaAtualizada = await tarefasModel.atualizar(Number(id), dadosAtualizados);
      if (!tarefaAtualizada) {
        const erro = new Error('Tarefa não encontrada.');
        erro.status = 404;
        throw erro;
      }
      return tarefaAtualizada;
    } catch (error) {
      if (error.code === 'P2025') {
        const erro = new Error('Tarefa não encontrada.');
        erro.status = 404;
        throw erro;
      }
      throw error;
    }
  },

  async deletar(id) {
    try {
      const tarefaDeletada = await tarefasModel.deletar(Number(id));
      if (!tarefaDeletada) {
        const erro = new Error('Tarefa não encontrada.');
        erro.status = 404;
        throw erro;
      }
      return tarefaDeletada;
    } catch (error) {
      if (error.code === 'P2025') {
        const erro = new Error('Tarefa não encontrada.');
        erro.status = 404;
        throw erro;
      }
      throw error;
    }
  }
};

module.exports = tarefasService;
