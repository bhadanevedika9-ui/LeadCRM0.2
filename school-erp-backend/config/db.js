const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DATABASE_URL || 'postgres://username:password@localhost:5432/school_crm', {
    dialect: 'postgres',
    logging: false, // set to console.log for debugging
});

module.exports = sequelize;