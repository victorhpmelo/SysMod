const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Transacao = sequelize.define('Transacao', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  descricao: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Descrição é obrigatória'
      }
    }
  },
  valor: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      isDecimal: {
        msg: 'Valor deve ser um número válido'
      },
      notNull: {
        msg: 'Valor é obrigatório'
      }
    }
  },
  tipo: {
    type: DataTypes.ENUM('Receita', 'Despesa'),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Tipo é obrigatório'
      }
    }
  },
  categoria: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Categoria é obrigatória'
      }
    }
  },
  data: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    validate: {
      isDate: {
        msg: 'Data deve ser válida'
      }
    }
  },
  observacoes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'transacoes',
  timestamps: true
});

module.exports = Transacao;
