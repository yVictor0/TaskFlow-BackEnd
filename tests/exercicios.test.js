const criar_error = require('../src/utils/criarErro');
const traduzir_error_prisma = require('../src/utils/traduzirErrorPrisma');

describe('Exercícios - Tratamento de Erros', () => {
  test('1. criar_error(500, "Erro interno no servidor") tem status 500 e detalhes undefined', () => {
    const erro = criar_error(500, 'Erro interno no servidor');

    expect(erro.status).toBe(500);
    expect(erro.message).toBe('Erro interno no servidor');
    expect(erro.detalhes).toBeUndefined();
  });

  test('2. P2003 ao atualizar (PUT) vira 400 com mensagem "Um dos ids informados não existe"', () => {
    const erroPrisma = { code: 'P2003' };
    const resultado = traduzir_error_prisma(erroPrisma, 'PUT');

    expect(resultado.status).toBe(400);
    expect(resultado.message).toBe('Um dos ids informados não existe');
  });

  test('3. P2025 tem a mensagem "Registro não encontrado"', () => {
    const erroPrisma = { code: 'P2025' };
    const resultado = traduzir_error_prisma(erroPrisma, 'GET');

    expect(resultado.status).toBe(404);
    expect(resultado.message).toBe('Registro não encontrado');
  });

  test('4. P2003 ao excluir (DELETE) tem a mensagem "Não é possível excluir: existem registros ligados a este"', () => {
    const erroPrisma = { code: 'P2003' };
    const resultado = traduzir_error_prisma(erroPrisma, 'DELETE');

    expect(resultado.status).toBe(400);
    expect(resultado.message).toBe('Não é possível excluir: existem registros ligados a este');
  });
});