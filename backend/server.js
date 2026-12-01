require('dotenv').config()
const express = require('express')
const cors = require('cors')
const mysql = require('mysql2/promise')

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

// Pool de conexões com o MySQL
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'dsw2_atividade_4bim',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

// ---------- Newsletter ----------
app.get('/newsletter', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM newsletter ORDER BY criado_em DESC')
    res.json(rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ erro: 'Erro ao listar inscrições' })
  }
})

app.post('/newsletter', async (req, res) => {
  try {
    const { email } = req.body
    if (!email) {
      return res.status(400).json({ erro: 'E-mail é obrigatório' })
    }

    const [result] = await pool.query(
      'INSERT INTO newsletter (email) VALUES (?)',
      [email]
    )

    res.status(201).json({
      id: result.insertId,
      email,
      criado_em: new Date().toISOString(),
    })
  } catch (err) {
    console.error(err)
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ erro: 'E-mail já cadastrado' })
    }
    res.status(500).json({ erro: 'Erro ao cadastrar newsletter' })
  }
})

// ---------- Produtos ----------
app.get('/produtos', async (_req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM produtos ORDER BY criado_em DESC'
    )
    res.json(rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ erro: 'Erro ao listar produtos' })
  }
})

app.get('/produtos/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM produtos WHERE id = ?', [
      req.params.id,
    ])
    if (rows.length === 0) {
      return res.status(404).json({ erro: 'Produto não encontrado' })
    }
    res.json(rows[0])
  } catch (err) {
    console.error(err)
    res.status(500).json({ erro: 'Erro ao buscar produto' })
  }
})

app.post('/produtos', async (req, res) => {
  try {
    const {
      nome,
      slug,
      preco,
      estoque,
      marca,
      modelo,
      descricao,
      capa,
    } = req.body

    if (!nome || !slug || preco === undefined || estoque === undefined) {
      return res.status(400).json({
        erro: 'Nome, slug, preço e estoque são obrigatórios',
      })
    }

    const [result] = await pool.query(
      `INSERT INTO produtos
        (nome, slug, preco, estoque, marca, modelo, descricao, capa)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [nome, slug, preco, estoque, marca || null, modelo || null, descricao || null, capa || null]
    )

    const [rows] = await pool.query('SELECT * FROM produtos WHERE id = ?', [
      result.insertId,
    ])

    res.status(201).json(rows[0])
  } catch (err) {
    console.error(err)
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ erro: 'Slug já cadastrado' })
    }
    res.status(500).json({ erro: 'Erro ao cadastrar produto' })
  }
})

app.put('/produtos/:id', async (req, res) => {
  try {
    const [existing] = await pool.query('SELECT id FROM produtos WHERE id = ?', [
      req.params.id,
    ])
    if (existing.length === 0) {
      return res.status(404).json({ erro: 'Produto não encontrado' })
    }

    const {
      nome,
      slug,
      preco,
      estoque,
      marca,
      modelo,
      descricao,
      capa,
    } = req.body

    await pool.query(
      `UPDATE produtos SET
        nome = ?, slug = ?, preco = ?, estoque = ?,
        marca = ?, modelo = ?, descricao = ?, capa = ?
       WHERE id = ?`,
      [
        nome, slug, preco, estoque,
        marca || null, modelo || null, descricao || null, capa || null,
        req.params.id,
      ]
    )

    const [rows] = await pool.query('SELECT * FROM produtos WHERE id = ?', [
      req.params.id,
    ])
    res.json(rows[0])
  } catch (err) {
    console.error(err)
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ erro: 'Slug já cadastrado' })
    }
    res.status(500).json({ erro: 'Erro ao atualizar produto' })
  }
})

app.delete('/produtos/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM produtos WHERE id = ?', [
      req.params.id,
    ])
    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Produto não encontrado' })
    }
    res.status(204).send()
  } catch (err) {
    console.error(err)
    res.status(500).json({ erro: 'Erro ao excluir produto' })
  }
})

// ---------- Inicialização ----------
app.listen(PORT, () => {
  console.log(`Backend rodando em http://localhost:${PORT}`)
})

module.exports = app
