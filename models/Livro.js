//Criando a tabela de Livro
export default (sequelize,DataTypes) =>{
    const Livro = sequelize.define("Livro", {
        titulo:{type:DataTypes.STRING, allowNull: false},
        autor:{type:DataTypes.STRING, allowNull: false},
        genero:{type:DataTypes.STRING, allowNull: false},
        quantidade:{type:DataTypes.INTEGER, allowNull: false}
    })
    return Livro
} 