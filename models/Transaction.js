module.exports = (sequelize, DataTypes) => {
  const Transaction = sequelize.define("Transaction", {
    transactionDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  });

  Transaction.associate = (models) => {
    Transaction.belongsTo(models.Member);
    Transaction.hasMany(models.Transaction_details);
  };

  return Transaction;
};
