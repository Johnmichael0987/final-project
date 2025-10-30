module.exports = (sequelize, DataTypes) => {
  const Transaction_details = sequelize.define("Transaction_details", {
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
  });
  Transaction_details.associate = (models) => {
    Transaction_details.belongsTo(models.Transaction);
    Transaction_details.belongsTo(models.Service);
    Transaction_details.hasMany(models.Payment);
  };

  return Transaction_details;
};
