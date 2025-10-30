module.exports = (sequelize, DataTypes) => {
  const Service = sequelize.define("Service", {
    discription: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  Service.assocaite = (models) => {
    Service.hasMany(models.Transaction_details);
  };

  return Service;
};
