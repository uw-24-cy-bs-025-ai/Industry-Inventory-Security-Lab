const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, '..', 'industry-lab.db'));
db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sku TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    unit_price REAL NOT NULL
  );
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_ref TEXT NOT NULL UNIQUE,
    customer_code TEXT NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    FOREIGN KEY(product_id) REFERENCES products(id)
  );
`);

const productCount = db.prepare('SELECT COUNT(*) AS n FROM products').get().n;
if (productCount === 0) {
  const add = db.prepare('INSERT INTO products (sku,name,category,quantity,unit_price) VALUES (?,?,?,?,?)');
  add.run('TOOL-100', 'Cordless Drill', 'Power Tools', 18, 79.99);
  add.run('SAFE-210', 'Safety Goggles', 'Safety Equipment', 64, 12.50);
  add.run('CABL-330', 'Extension Cable', 'Electrical', 27, 21.00);
  add.run('LAMP-410', 'Inspection Lamp', 'Workshop Equipment', 9, 34.75);
}
const orderCount = db.prepare('SELECT COUNT(*) AS n FROM orders').get().n;
if (orderCount === 0) {
  const addOrder = db.prepare('INSERT INTO orders (order_ref,customer_code,product_id,quantity,status) VALUES (?,?,?,?,?)');
  addOrder.run('ORD-DEMO-101', 'BIZ-A12', 1, 2, 'processing');
  addOrder.run('ORD-DEMO-102', 'BIZ-B07', 2, 10, 'pending');
  addOrder.run('ORD-DEMO-103', 'BIZ-C19', 3, 3, 'dispatched');
}

module.exports = db;
