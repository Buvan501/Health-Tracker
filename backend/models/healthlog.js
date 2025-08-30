module.exports = (sequelize, DataTypes) => {
  const HealthLog = sequelize.define('HealthLog', {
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
    sleep_hours: {
      type: DataTypes.FLOAT,
      allowNull: true
    },
    calories_intake: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    water_intake: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    steps: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    mood: {
      type: DataTypes.STRING,
      allowNull: true
    }
  }, {
    tableName: 'health_logs',
  underscored: true,
  timestamps: false,
  createdAt: false,
  updatedAt: false
  });

  return HealthLog;
};