//importando os parâmetros para criar as tabelas
import sequelize from "../config/database.js";
import { DataTypes } from "sequelize";
//importando os modelos das tabelas
import UsuarioModel from "./Usuario.js";
import LivroModel from "./Livro.js";
import AluguelModel from "./Aluguel.js";

//criando as tabelas para inserir no meu SGBD
const Usuario = UsuarioModel(sequelize,DataTypes);
const Livro = LivroModel(sequelize,DataTypes);
const Aluguel = AluguelModel(sequelize,DataTypes);

//Aluguel só pode ter um usuario e só pode ter um livro
Aluguel.belongsTo(Usuario, {foreignKey: "usuarioId"})
Aluguel.belongsTo(Livro, {foreignKey:"livroId"})
//Livro e usuario podem ter varios alugueis
Livro.hasMany(Aluguel,{foreignKey:"livroId"})
Usuario.hasMany(Aluguel,{foreignKey:"usuarioId"})

//exportando as tabelas e o sequelize
export default {
    sequelize,
    Usuario,
    Livro,
    Aluguel
}



