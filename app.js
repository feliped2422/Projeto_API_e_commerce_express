const express = require("express");
const app = express();

app.use(express.json());

const produtosRoutes = require("./routes/produtosRoutes");
const clientesRoutes = require("./routes/clientesRoutes");
const pedidosRoutes = require("./routes/pedidosRoutes");

app.use("/produtos", produtosRoutes);
app.use("/clientes", clientesRoutes);
app.use("/pedidos", pedidosRoutes);

app.listen(3000, () => console.log("API rodando na porta 3000"));
