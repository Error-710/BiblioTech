import db from "./models/index.js";
import express from "express";
import livroRoutes from "./routes/livroRoutes.js"
import dotenv from "dotenv"
import errorHandler from "./middlewares/errorHandler.js";

dotenv.config()
const {sequelize} =  db;

//Sincronizando as tabelas com o banco de dados
try {
    await sequelize.sync({force:false});
    console.log("Tabelas Criadas com Sucesso");

} catch (error) {
    console.log("Falha ao sincronizar com BD", error);
}

const app = express();
app.use(express.json())

app.use("/Livro", livroRoutes);

app.use(errorHandler);

app.listen(process.env.PORT, () => {
    console.log("Servidor rodando com sucesso");
})

