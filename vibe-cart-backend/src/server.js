require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize, Product } = require('./db');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const { seed } = require('./seed');

const PORT = process.env.PORT || 5000;

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use(productRoutes);
app.use(cartRoutes);

// Basic healthcheck
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  if (!res.headersSent) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    // Auto-seed only if no products exist
    const count = await Product.count();
    if (count === 0) {
      console.log('No products found — running auto-seed...');
      await seed();
    } else {
      console.log(`Products already present (${count}) — skipping auto-seed.`);
    }

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
