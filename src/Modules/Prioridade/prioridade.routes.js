const express = require('express');
const router = express.Router();
const PrioridadeController = require('./prioridade.controller');

router.get('/', PrioridadeController.ListarPrioridade);

module.exports = router;