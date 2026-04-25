import db from "./models/index.js";
import express from "express";
import LivroRoute from "./routes/LivroRoute.js"
import dotenv from "dotenv"

dotenv.config()
const {sequelize} =  db;

//Sincronizando as tabelas com o banco de dados
try {
    await sequelize.sync({force:false});
    console.log("Tabelas Criadas com Sucesso")

} catch (error) {
    console.log("Falha ao sincronizar com BD", error)
}

const app = express();

app.use("/Livro", LivroRoute)


app.listen(process.env.PORT, () => {
    console.log("Servidor rodando com sucesso")
})

