
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { autenticar } from "./middleware/autenticar.js";
import inteligenciaRoutes from "./routes/inteligencia.routes.js";

dotenv.config();

console.log(
    "Certificados do Windows:",
    process.env.NODE_USE_SYSTEM_CA
);

const app = express();
const PORT = process.env.PORT || 3000;

// Configurações gerais
app.use(cors());
app.use(express.json());

// Rotas da Inteligência do Restaurante
app.use("/api/inteligencia", inteligenciaRoutes);

// Rota principal
app.get("/", (req, res) => {
    res.json({
        sucesso: true,
        mensagem: "Servidor de Relatórios Inteligentes funcionando!"
    });
});

// Verificação de status
app.get("/api/status", (req, res) => {
    res.json({
        servidor: "online",
        modulo: "Relatórios Inteligentes",
        versao: "1.0.0"
    });
});

// Verificação de autenticação
app.get("/api/usuario", autenticar, (req, res) => {
    res.json({
        sucesso: true,
        mensagem: "Funcionário autenticado!",
        usuario: {
            id: req.usuario.id,
            email: req.usuario.email
        }
    });
});

// Inicialização do servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
