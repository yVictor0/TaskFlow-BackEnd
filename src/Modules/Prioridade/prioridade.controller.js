const prioridadeService = require('./prioridade.service');

const PrioridadeController = {
  async ListarPrioridade(req, res) {
    try {
      const prioridades = await prioridadeService.listar();
      return res.json(prioridades);
    } catch (error) {
      console.error('Erro ao listar prioridades:', error);
      return res
        .status(500)
        .json({ erro: 'Erro interno no servidor ao listar prioridades' });
    }
  }
};

module.exports = PrioridadeController;