require('dotenv').config();

const express = require('express');
const cors = require('cors');

// Documentação Swagger
const swaggerUi = require('swagger-ui-express');
const openapi = require('./docs/openApi');

// Rotas Modulares
const tarefasR = require('./Modules/Tarefas/tarefas.routes');
const usuariosR = require('./Modules/Usuarios/usuarios.routes');
const projetosR = require('./Modules/projetos/projetos.routes');
const prioridadeR = require('./Modules/Prioridade/prioridade.routes');
const authRouters = require('./Modules/Auth/auth.routes');

// Middlewares
const logger = require('./middlewares/logger');
const validarContentType = require('./middlewares/validarContentType');
const autenticar = require('./middlewares/autenticar');
const tratarErros = require('./middlewares/erro.middleware');

const app = express();

// Configuração do CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Rota de status (Health Check)
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    mensagem: 'API TaskFlow rodando na Vercel!',
    documentacao: '/docs'
  });
});

// Documentação
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapi));

// Middlewares Globais
app.use(logger);
app.use(validarContentType);

// Rotas Públicas
app.use('/auth', authRouters);

// Rotas Protegidas
app.use('/tarefas', autenticar, tarefasR);
app.use('/usuarios', autenticar, usuariosR);
app.use('/projetos', autenticar, projetosR);
app.use('/prioridades', autenticar, prioridadeR);

// Tratamento de Rota Não Encontrada (404)
app.use((req, res) => {
  const rota = `${req.method} ${req.url}`;
  res.status(404).json({
    sucesso: false,
    mensagem: `Rota ${rota} não encontrada`
  });
});

// Middleware Global de Erros
app.use(tratarErros);

module.exports = app;