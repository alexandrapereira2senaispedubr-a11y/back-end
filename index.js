// importações de bibliotecas e configurações básicas
const http = require("http");
const porta = 3000;
const express = require("express"); // Linha adicionada
const app = express(); // Linha adicionada


 // rotas da aplicação
app.get("/", (req, res) => {
  res.send("rota raiz");

  app.get("/sp", (req, res) => {
  res.send("São Paulo");
});

app.get("/rj", (req, res) => {
  res.send("Rio de Janeiro");
});
});


// Coloca o servidor no ar
app.listen(porta, () => {
  console.log("Servidor rodando");
  console.log("Endereco: http://localhost:" + porta);
});


