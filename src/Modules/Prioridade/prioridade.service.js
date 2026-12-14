const prioridadeModel = require('./prioridade.model');

const prioridadeService = {
  async listar() {
    const prioridades = await prioridadeModel.listar();

    if (!prioridades || prioridades.length === 0) {
      return [];
    }

    return prioridades;
  }
};

module.exports = prioridadeService;