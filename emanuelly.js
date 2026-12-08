const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Array inicial de produtos
let produtos = [
  { id: 1, nome: 'Notebook', preco: 3500.00, estoque: 10 },
  { id: 2, nome: 'Mouse', preco: 80.00, estoque: 25 }
];
let proximoId = 3;

// 1. Listar todos os produtos (GET)
app.get('/produtos', (req, res) => {
  res.status(200).json(produtos);
});

// 2. Consultar produto por ID (GET)
app.get('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const produto = produtos.find(p => p.id === id);

  if (!produto) {
    return res.status(404).json({ mensagem: 'Produto não encontrado' });
  }
  res.status(200).json(produto);
});

// 3. Cadastrar novo produto (POST)
app.post('/produtos', (req, res) => {
  const { nome, preco, estoque } = req.body;

  if (!nome || preco === undefined) {
    return res.status(400).json({ mensagem: 'Nome e preço são obrigatórios' });
  }

  const novoProduto = {
    id: proximoId++,
    nome,
    preco: Number(preco),
    estoque: estoque !== undefined ? Number(estoque) : 0
  };

  produtos.push(novoProduto);
  res.status(201).json(novoProduto);
});

// 4. Atualizar produto existente (PUT)
app.put('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, preco, estoque } = req.body;
  const index = produtos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ mensagem: 'Produto não encontrado' });
  }

  produtos[index] = {
    id,
    nome: nome ?? produtos[index].nome,
    preco: preco !== undefined ? Number(preco) : produtos[index].preco,
    estoque: estoque !== undefined ? Number(estoque) : produtos[index].estoque
  };

  res.status(200).json(produtos[index]);
});

// 5. Excluir produto (DELETE)
app.delete('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = produtos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ mensagem: 'Produto não encontrado' });
  }

  const removido = produtos.splice(index, 1);
  res.status(200).json({ mensagem: 'Produto excluído com sucesso', produto: removido[0] });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});