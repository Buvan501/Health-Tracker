const { Sequelize, DataTypes } = require("sequelize");
const env = process.env.NODE_ENV || "development";
const cfg = require("../config/config")[env];

const sequelize = new Sequelize(cfg.database, cfg.username, cfg.password, {
  host: cfg.host,
  dialect: cfg.dialect,
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = require("./user")(sequelize, DataTypes);
db.HealthLog = require("./healthlog")(sequelize, DataTypes);
db.Prediction = require("./prediction")(sequelize, DataTypes);

module.exports = db;
