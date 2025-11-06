const path = require('path');
const { Sequelize, DataTypes } = require('sequelize');

const storagePath = path.resolve(__dirname, '..', 'database.sqlite');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: storagePath,
  logging: false,
});

const Product = require('./models/Product')(sequelize, DataTypes);
const CartItem = require('./models/CartItem')(sequelize, DataTypes);

// Associations
Product.hasMany(CartItem, { foreignKey: 'productId', onDelete: 'CASCADE' });
CartItem.belongsTo(Product, { foreignKey: 'productId' });

module.exports = {
  sequelize,
  Product,
  CartItem,
};
