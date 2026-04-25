//criando a tabela de aluguel
export default (sequelize,DataTypes) => {
    const Aluguel = sequelize.define("Aluguel", {
        usuarioId:{type:DataTypes.INTEGER, allowNull: false},
        livroId:{type:DataTypes.INTEGER, allowNull: false},
        data_emprestimo:{type:DataTypes.DATEONLY, allowNull: false},
        data_devolucao:{type:DataTypes.DATEONLY, allowNull: false},
        devolucao_real:{type:DataTypes.DATEONLY, allowNull: false}
    })
    return Aluguel
}