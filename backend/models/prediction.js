module.exports = (sequelize, DataTypes) => {
  const Prediction = sequelize.define('Prediction', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    prediction_text: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    risk_level: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    tableName: 'predictions',
  underscored: true,
  timestamps: false,
  createdAt: false,
  updatedAt: false
  });

  return Prediction;
};