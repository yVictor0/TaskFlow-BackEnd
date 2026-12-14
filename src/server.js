const app = require('./app');
const prisma = require('./database/prisma');

const client = prisma.default || prisma;
const PORT = process.env.PORT || 3001;

async function iniciarServidor() {
  try {
    await client.$connect();
    console.log('Banco de dados conectado com sucesso via Prisma!');

    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
      console.log(`Documentação Swagger disponível em http://localhost:${PORT}/docs`);
    });
  } catch (error) {
    console.error('Erro ao conectar ao banco de dados:', error.message);
    process.exit(1);
  }
}

iniciarServidor();