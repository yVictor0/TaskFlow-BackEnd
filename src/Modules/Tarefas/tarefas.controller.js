const tarefasService = require('./tarefas.service');

const tarefasController = {
  async listar(req, res) {
    try {
      const usuario_id = req.query.usuario_id || req.usuario?.id;
      const tarefas = await tarefasService.listar(usuario_id);
      return res.json(tarefas);
    } catch (error) {
      console.error('ERRO AO LISTAR TAREFAS:', error);
      return res.status(error.status || 500).json({
        erro: error.status ? error.message : 'Erro ao carregar tarefas.'
      });
    }
  },

  async buscar(req, res) {
    try {
      const { id } = req.params;
      if (!id || isNaN(Number(id))) {
        return res.status(400).json({ erro: 'ID da tarefa válido é obrigatório.' });
      }

      const tarefa = await tarefasService.buscar(Number(id));
      if (!tarefa) {
        return res.status(404).json({ erro: 'Tarefa não encontrada.' });
      }

      return res.json(tarefa);
    } catch (error) {
      console.error('ERRO AO BUSCAR TAREFA:', error);
      return res.status(error.status || 500).json({
        erro: error.status ? error.message : 'Erro ao buscar tarefa.'
      });
    }
  },

  async criar(req, res) {
    try {
      const novaTarefa = await tarefasService.criar(req.body, req.usuario?.id);
      return res.status(201).json(novaTarefa);
    } catch (error) {
      console.error('ERRO AO CRIAR TAREFA NO CONTROLLER:', error);
      return res.status(error.status || 500).json({
        erro: error.status ? error.message : 'Erro ao criar tarefa.'
      });
    }
  },

  async atualizar(req, res) {
    try {
      const { id } = req.params;
      if (!id || isNaN(Number(id))) {
        return res.status(400).json({ erro: 'ID da tarefa válido é obrigatório.' });
      }

      const tarefaAtualizada = await tarefasService.atualizar(Number(id), req.body);
      return res.json(tarefaAtualizada);
    } catch (error) {
      console.error('ERRO AO ATUALIZAR TAREFA:', error);
      return res.status(error.status || 500).json({
        erro: error.status ? error.message : 'Erro interno ao atualizar tarefa.'
      });
    }
  },

  async deletar(req, res) {
    try {
      const { id } = req.params;
      if (!id || isNaN(Number(id))) {
        return res.status(400).json({ erro: 'ID da tarefa válido é obrigatório.' });
      }

      const tarefaDeletada = await tarefasService.deletar(Number(id));
      return res.status(200).json({
        mensagem: 'Tarefa eliminada com sucesso!',
        tarefa: tarefaDeletada
      });
    } catch (error) {
      console.error('ERRO AO DELETAR TAREFA:', error);
      return res.status(error.status || 500).json({
        erro: error.status ? error.message : 'Erro ao apagar tarefa.'
      });
    }
  }
};

module.exports = tarefasController;
