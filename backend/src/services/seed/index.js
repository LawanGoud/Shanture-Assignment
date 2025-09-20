import 'dotenv/config';
import mongoose from 'mongoose';
import { faker } from '@faker-js/faker';
import { seasonalityFactor } from './seasonality.js';
import { REGIONS, CHANNELS, CATEGORIES, TYPES } from './dataPools.js';
import Customer from '../../models/Customer.js';
import Product from '../../models/Product.js';
import Order from '../../models/Order.js';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/revenue_guardian';

async function run(){
  await mongoose.connect(MONGODB_URI);
  await Promise.all([Customer.deleteMany({}), Product.deleteMany({}), Order.deleteMany({})]);

  const products = [];
  for(const cat of CATEGORIES){
    for(let i=0;i<8;i++){
      const price = faker.number.float({min:100, max:5000, precision:1});
      const cost = price * faker.number.float({min:0.5, max:0.8, precision:0.01});
      const elasticity = cat==='Electronics' ? 1.1 : cat==='Grocery' ? 0.3 : 0.8;
      products.push({ name: `${cat} ${faker.commerce.productName()}`, category: cat, price, cost, elasticity });
    }
  }
  const productDocs = await Product.insertMany(products);

  const customers = [];
  for(let i=0;i<200;i++){
    customers.push({
      name: faker.person.fullName(),
      region: faker.helpers.arrayElement(REGIONS),
      type: faker.helpers.arrayElement(TYPES),
      channel: faker.helpers.arrayElement(CHANNELS)
    });
  }
  const customerDocs = await Customer.insertMany(customers);

  const today = new Date();
  const start = new Date(today); start.setDate(start.getDate()-730);
  const orders = [];
  for(let d = new Date(start); d <= today; d.setDate(d.getDate()+1)){
    const dailyBase = 20 * seasonalityFactor(d);
    const ordersCount = Math.max(5, Math.floor(dailyBase + faker.number.int({min:-5, max:5})));
    for(let o=0;o<ordersCount;o++){
      const c = faker.helpers.arrayElement(customerDocs);
      const items = [];
      const itemCount = faker.number.int({min:1,max:3});
      for(let k=0;k<itemCount;k++){
        const p = faker.helpers.arrayElement(productDocs);
        const qty = faker.number.int({min:1,max:4});
        const unitPrice = p.price;
        const discountPct = faker.number.int({min:0,max:25});
        items.push({ productId: p._id, qty, unitPrice, discountPct });
      }
      orders.push({ orderDate: new Date(d), customerId: c._id, items, region: c.region, channel: c.channel });
    }
  }
  await Order.insertMany(orders);
  console.log('✅ Seeded products, customers, and orders');
  await mongoose.disconnect();
}
run().catch(e=>{ console.error(e); process.exit(1); });
