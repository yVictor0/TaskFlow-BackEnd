const usuariosService = require('./usuarios.service');

const usuariosController = {
  async listarUsuarios(req, res) {
    try {
      const usuarios = await usuariosService.listar();
      return res.json(usuarios);
    } catch (error) {
      console.error('Erro ao listar usuários:', error);
      return res.status(error.status || 500).json({
        erro: error.status ? error.message : 'Erro interno no servidor ao listar usuários'
      });
    }
  },

  async usuariosId(req, res) {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        return res.status(400).json({ erro: 'ID inválido' });
      }

      const usuario = await usuariosService.buscarPorId(id);
      return res.json(usuario);
    } catch (error) {
      console.error('Erro ao buscar usuário por ID:', error);
      return res.status(error.status || 500).json({
        erro: error.status ? error.message : 'Erro interno no servidor'
      });
    }
  },

  async adicionarNovoUsuario(req, res) {
    try {
      const novoUsuario = await usuariosService.criar(req.body);
      return res.status(201).json(novoUsuario);
    } catch (error) {
      console.error('Erro ao adicionar usuário:', error);
      return res.status(error.status || 500).json({
        erro: error.status ? error.message : 'Erro interno no servidor ao cadastrar usuário'
      });
    }
  },

  async atualizarUsuario(req, res) {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        return res.status(400).json({ erro: 'ID inválido' });
      }

      const usuarioAtualizado = await usuariosService.atualizar(id, req.body);
      return res.json(usuarioAtualizado);
    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);
      return res.status(error.status || 500).json({
        erro: error.status ? error.message : 'Erro interno no servidor ao atualizar usuário'
      });
    }
  },

  async excluirUsuario(req, res) {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        return res.status(400).json({ erro: 'ID inválido' });
      }

      const removido = await usuariosService.excluir(id);
      return res.json({ mensagem: 'Usuário removido com sucesso', usuario: removido });
    } catch (error) {
      console.error('Erro ao excluir usuário:', error);
      return res.status(error.status || 500).json({
        erro: error.status ? error.message : 'Erro interno no servidor ao excluir usuário'
      });
    }
  }
};

module.exports = usuariosController;