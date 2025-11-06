const { sequelize, Product } = require('./db');

const seedData = [
  { 
    name: 'Gradient Graphic T-Shirt', 
    price: 1599,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
    description: 'Premium cotton t-shirt with a comfortable fit. Perfect for everyday wear with breathable fabric and modern design.',
    category: 'T-shirts',
    rating: 4.5
  },
  { 
    name: 'Polo with Tipping Details', 
    price: 2999,
    image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500&h=500&fit=crop',
    description: 'Classic polo shirt with stylish tipping details. Made from premium pique cotton for lasting comfort and elegance.',
    category: 'Shirts',
    rating: 4.5
  },
  { 
    name: 'Black Striped T-Shirt', 
    price: 1899,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&h=500&fit=crop',
    description: 'Trendy black striped t-shirt with modern cut. Perfect casual wear that pairs well with jeans or shorts.',
    category: 'T-shirts',
    rating: 4.5
  },
  { 
    name: 'Skinny Fit Jeans', 
    price: 3499,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop',
    description: 'Stylish skinny fit jeans made from premium denim. Features modern cut and excellent durability for long-lasting wear.',
    category: 'Jeans',
    rating: 4.5
  },
  { 
    name: 'Checkered Shirt', 
    price: 2499,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=500&fit=crop',
    description: 'Classic checkered pattern shirt perfect for casual or semi-formal occasions. Comfortable cotton blend fabric.',
    category: 'Shirts',
    rating: 4.5
  },
  { 
    name: 'Sleeve Striped T-Shirt', 
    price: 1799,
    image: 'https://images.unsplash.com/photo-1622445275576-721325763afe?w=500&h=500&fit=crop',
    description: 'Unique sleeve striped design t-shirt. Orange and white combination for a bold, sporty look.',
    category: 'T-shirts',
    rating: 4.5
  },
  { 
    name: 'Vertical Striped Shirt', 
    price: 2799,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&h=500&fit=crop',
    description: 'Elegant vertical striped shirt in green tones. Perfect for office wear or smart casual events.',
    category: 'Shirts',
    rating: 4.5
  },
  { 
    name: 'Courage Graphic T-Shirt', 
    price: 1899,
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&h=500&fit=crop',
    description: 'Bold orange t-shirt with inspiring courage graphic. Made from soft cotton for all-day comfort.',
    category: 'T-shirts',
    rating: 4.5
  },
  { 
    name: 'Loose Fit Bermuda Shorts', 
    price: 1299,
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&h=500&fit=crop',
    description: 'Comfortable loose fit bermuda shorts. Perfect for summer days with breathable fabric and casual style.',
    category: 'Shorts',
    rating: 4.5
  },
  { 
    name: 'Faded Skinny Jeans', 
    price: 3299,
    image: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=500&h=500&fit=crop',
    description: 'Trendy faded skinny jeans with distressed details. Modern denim style that never goes out of fashion.',
    category: 'Jeans',
    rating: 4.5
  },
  { 
    name: 'Running Sneakers', 
    price: 7499,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
    description: 'High-performance running sneakers with advanced cushioning technology. Lightweight design for maximum comfort.',
    category: 'Footwear',
    rating: 4.8
  },
  { 
    name: 'Leather Watch', 
    price: 12499,
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop',
    description: 'Elegant leather watch with precision movement. Classic design that complements any outfit with timeless sophistication.',
    category: 'Accessories',
    rating: 4.9
  },
  { 
    name: 'Canvas Backpack', 
    price: 3749,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop',
    description: 'Durable canvas backpack with multiple compartments. Perfect for daily commute or weekend adventures.',
    category: 'Bags',
    rating: 4.5
  },
  { 
    name: 'Polarized Sunglasses', 
    price: 6649,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop',
    description: 'Premium polarized sunglasses with UV protection. Stylish frames that provide superior eye protection.',
    category: 'Accessories',
    rating: 4.7
  },
  { 
    name: 'White Casual Sneakers', 
    price: 5499,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop',
    description: 'Classic white sneakers perfect for any casual outfit. Comfortable cushioning and timeless design.',
    category: 'Footwear',
    rating: 4.6
  },
];

async function seed() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true }); // This will drop and recreate tables

    await Product.bulkCreate(seedData);
    console.log('Seeded products successfully.');
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

// If run directly, perform seeding. Also export for programmatic use (server auto-seed).
if (require.main === module) {
  seed();
}

module.exports = { seed };
