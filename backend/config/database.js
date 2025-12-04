const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

let isDatabaseConnected = false;

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('PostgreSQL conectado com sucesso!');
    
    // Sincronizar modelos com o banco de dados
    await sequelize.sync({ alter: true });
    console.log('Tabelas sincronizadas!');
    isDatabaseConnected = true;
  } catch (error) {
    console.error('⚠️  Erro ao conectar ao PostgreSQL:', error.message);
    console.log('🔄 Usando fallback: LocalStorage (JSON)');
    isDatabaseConnected = false;
  }
};

const isConnected = () => isDatabaseConnected;

module.exports = { sequelize, connectDB, isConnected };
