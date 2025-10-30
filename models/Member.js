module.exports = (sequelize, DataTypes) => {
  const Member = sequelize.define("Member", {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    join_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  });

  Member.associate = (models) => {
    Member.hasOne(models.User);
    Member.hasMany(models.Transaction);
  };

  return Member;
};
