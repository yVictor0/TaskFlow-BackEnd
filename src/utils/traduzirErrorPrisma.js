const criar_error = require('./criarErro');

function traduzir_error_prisma(erro, metodo) {
  if (erro.code === 'P2025') {
    return criar_error(404, 'Registro não encontrado');
  }

  if (erro.code === 'P2003') {
    if (metodo === 'DELETE') {
      return criar_error(400, 'Não é possível excluir: existem registros ligados a este');
    }
    return criar_error(400, 'Um dos ids informados não existe');
  }

  return erro;
}

module.exports = traduzir_error_prisma;