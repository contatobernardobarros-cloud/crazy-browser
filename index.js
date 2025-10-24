const express = require("express");
const fs = require("fs");
const cors = require("cors");
const { connect } = require("http2");
const app = express();
const path = require("path");
const port = 3000;

app.use(cors());
app.use(express.json());

app.post("/registro", (req, res) => {
  const { dado, origem, dataHora, navegador } = req.body;
  console.log(`[${dataHora}] Valor recebido: ${dado} | Origem: ${origem}`);

  fs.appendFileSync(
    "registros.json",
    JSON.stringify({ dado, origem, dataHora, navegador }) + "\n"
  );

  res.status(200).json({ sucesso: true, recebido: dado });
});

// Variável para contar as requisições
let contador = 0;

// Middleware para incrementar o contador
app.use((req, res, next) => {
  contador++;
  console.log(contador);

  if (contador >= 500) {
    console.log("Treshold atingido");
    process.exit();
  }

  next(); // Continua o fluxo
});
// Serve arquivos estáticos da pasta "public"
app.use(express.static(path.join(__dirname, "public")));

// Define a rota para a raiz que serve o index.html
app.get("/", function (req, res) {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start the server
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
