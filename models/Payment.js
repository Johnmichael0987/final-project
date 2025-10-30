module.exports = (sequelize, DataTypes) => {
  const Payment = sequelize.define("Payment", {
    payment_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
  });
  Payment.associate = (models) => {
    Payment.belongsTo(models.Transaction_details);
  };

  return Payment;
};
