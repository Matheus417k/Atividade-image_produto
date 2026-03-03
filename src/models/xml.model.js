import pool from "../config/db.js";

const produtoModel = {

  // JÁ EXISTIA
  insert: async (pProduto) => {
    const sql = `
      INSERT INTO Produtos 
      (idCategoria, nomeProduto, valorProduto, vinculoImagem, dataCad) 
      VALUES (?,?,?,?,?)
    `;
    
    const values = [
      pProduto.idCategoria,
      pProduto.nomeProduto,
      pProduto.valorProduto,
      pProduto.vinculoImagem,
      pProduto.dataCad
    ];

    const [rows] = await pool.execute(sql, values);
    return rows;
  },

  // JÁ EXISTIA
  selectALL: async () => {
    const sql = `
      SELECT p.*, c.descricaoCategoria 
      FROM Produtos p
      INNER JOIN Categoria c ON p.idCategoria = c.idCategoria
    `;
    const [rows] = await pool.execute(sql);
    return rows;
  },

  // NOVO
  selectById: async (id) => {
    const sql = "SELECT * FROM Produtos WHERE idProduto = ?";
    const [rows] = await pool.execute(sql, [id]);
    return rows;
  },

  // NOVO
  update: async (id, pProduto) => {
    const sql = `
      UPDATE Produtos SET
      idCategoria = ?,
      nomeProduto = ?,
      valorProduto = ?,
      vinculoImagem = ?
      WHERE idProduto = ?
    `;

    const values = [
      pProduto.idCategoria,
      pProduto.nomeProduto,
      pProduto.valorProduto,
      pProduto.vinculoImagem,
      id
    ];

    const [rows] = await pool.execute(sql, values);
    return rows;
  },

  // NOVO
  delete: async (id) => {
    const sql = "DELETE FROM Produtos WHERE idProduto = ?";
    const [rows] = await pool.execute(sql, [id]);
    return rows;
  }

};

export default produtoModel;