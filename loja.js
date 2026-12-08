const express = require("express");
const app = express();
app.use(express.json());

let produtos = [
  { id: 1, nome: "Planner Ad Cadernos", preco: 60, estoque: 16, promocao: 60 < 100 },
  { id: 2, nome: "Hidratante Neutrogena HydroBoost", preco: 58, estoque: 30, promocao: 68 < 100 },
  { id: 3, nome: "Difusor de Secador de Cabelo", preco: 22, estoque: 43, promocao: 22 < 100 }
];

let proximoId = 4;

// ordena o array por preço
produtos.sort((a, b) => a.preco - b.preco);

// lista todos os produtos
app.get("/produtos", (req, res) => {
  res.status(200).json(produtos);
});

// busca os produtos
app.get("/produtos/:id", (req, res) => {
  const idProcurado = Number(req.params.id);
  let produtoEncontrado = null;

  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id === idProcurado) {
      produtoEncontrado = produtos[i];
      break;
    }
  }

  if (produtoEncontrado !== null) {
    return res.status(200).json(produtoEncontrado);
  } else {
  return res.status(404).json({ erro: "Produto não encontrado" });
  }
});

// cadastra um novo produto 
app.post("/produtos", (req, res) => {
  const novoProduto = {
    id: proximoId,
    nome: req.body.nome,
    preco: req.body.preco,
    estoque: req.body.estoque,
    promocao: req.body.preco < 100
  };

  proximoId++;
  produtos.push(novoProduto);

  return res.status(201).json(novoProduto);
});

// deletar o  produto 
app.delete("/produtos/:id", (req, res) => {
  const idProcurado = Number(req.params.id);
  let indiceEncontrado = -1;

  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id === idProcurado) {
      indiceEncontrado = i;
      break;
    }
  }

  if (indiceEncontrado === -1) {
    return res.status(404).json({ erro: "Produto não encontrado" });
  }

  produtos.splice(indiceEncontrado, 1);
  return res.status(200).json({ mensagem: "Produto removido com sucesso" });
});

app.listen(3001, () => {
  console.log("Servidor rodando na porta 3001!");
});