const express = require('express');
const router = express.Router();
const tarefasController = require('./tarefas.controller');

// Caso você tenha um middleware de autenticação (JWT), descomente a linha abaixo:
// const authMiddleware = require('../../middlewares/auth.middleware');
// router.use(authMiddleware);

router.get('/', tarefasController.listar);
router.get('/:id', tarefasController.buscar); // <--- ADICIONE ESSA LINHA
router.post('/', tarefasController.criar);
router.put('/:id', tarefasController.atualizar);
router.delete('/:id', tarefasController.deletar);

module.exports = router;
