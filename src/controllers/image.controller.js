import produtoModel from "../models/xml.model.js";

const produtoController = {

  cadastrar: async (req, res) => {
    try {

      const { idCategoria, nomeProduto, valorProduto } = req.body;

      if (!req.file) {
        return res.status(400).json({ message: "Imagem não enviada" });
      }

      const novoProduto = {
        idCategoria,
        nomeProduto,
        valorProduto,
        vinculoImagem: req.file.filename,
        dataCad: new Date()
      };

      await produtoModel.insert(novoProduto);

      res.status(201).json({ message: "Produto cadastrado com sucesso" });

    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erro ao cadastrar produto" });
    }
  },

  listarTodos: async (req, res) => {
    try {
      const produtos = await produtoModel.selectALL();
      res.status(200).json(produtos);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erro ao listar produtos" });
    }
  },

  listarPorId: async (req, res) => {
    try {
      const { id } = req.params;
      const produto = await produtoModel.selectById(id);
      res.status(200).json(produto);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erro ao buscar produto" });
    }
  },

  atualizar: async (req, res) => {
    try {
      const { id } = req.params;
      const { idCategoria, nomeProduto, valorProduto } = req.body;

      let nomeImagem = null;

      if (req.file) {
        nomeImagem = req.file.filename;
      }

      const produtoAtualizado = {
        idCategoria,
        nomeProduto,
        valorProduto,
        vinculoImagem: nomeImagem
      };

      await produtoModel.update(id, produtoAtualizado);

      res.status(200).json({ message: "Produto atualizado com sucesso" });

    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erro ao atualizar produto" });
    }
  },

  excluir: async (req, res) => {
    try {
      const { id } = req.params;
      await produtoModel.delete(id);
      res.status(200).json({ message: "Produto removido com sucesso" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erro ao remover produto" });
    }
  }

};

export default produtoController;