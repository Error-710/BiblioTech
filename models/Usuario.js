//Criando a tabela de Usuario
export default (sequelize, DataTypes) => {
    const Usuario = sequelize.define("Usuario",{
        nome:{type:DataTypes.STRING, allowNull: false},
        email:{type:DataTypes.STRING, allowNull: false, unique: true},
        //se for um bibliotecario a turma vai ser indefinida
        turma:{type:DataTypes.STRING, allowNull: true}
    })
    return Usuario;
}