import { Sequelize } from "sequelize";
import dotenv from "dotenv";
//configurando o dotenv para conseguir puxar a url do banco
dotenv.config();

//configurando o sequelize com meu banco de dados(neon)
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  protocol: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
});

//confirmando conexão com o banco de dados
sequelize.authenticate().then(()=>{
    console.log('bd conectado com sucesso')
}).catch((e) => {
    console.log("deu errado", e)
})

//exportando o meu banco configurado
export default sequelize;