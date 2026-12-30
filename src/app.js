const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '..', 'public')));

// Training finding A: untrusted search input is concatenated into SQL.
// Investigate the source-to-sink path and replace with parameterized query logic.
app.get('/api/products', (req, res) => {
  const search = req.query.search || '';
  const sql = `SELECT id, sku, name, category, quantity, unit_price FROM products WHERE name LIKE '%${search}%' OR sku LIKE '%${search}%'`;
  try {
    res.json(db.prepare(sql).all());
  } catch (error) {
    // Training finding B: raw internal database error details are sent to clients.
    res.status(400).json({ error: error.message });
  }
});

// Training finding C: order details are returned by numeric ID without an
// ownership/role authorization decision. Students should design server-side
// authorization and demonstrate both allowed and denied cases.
app.get('/api/orders/:id', (req, res) => {
  const order = db.prepare(`
    SELECT orders.id, order_ref, customer_code, product_id, quantity, status,
           products.name AS product_name
    FROM orders JOIN products ON products.id = orders.product_id
    WHERE orders.id = ?
  `).get(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

// Training finding D: inventory update trusts client-supplied values and
// performs incomplete server-side validation. Authentication/authorization
// is also intentionally omitted. Students must assess the combined risk.
app.post('/api/products/:id/stock-adjustment', (req, res) => {
  const quantity = req.body.quantity;
  const result = db.prepare('UPDATE products SET quantity = ? WHERE id = ?')
    .run(quantity, req.params.id);
  if (!result.changes) return res.status(404).json({ error: 'Product not found' });
  res.json({ message: 'Stock adjusted', productId: Number(req.params.id), quantity });
});

// Training finding E: reporting endpoint exposes business-wide stock data
// without checking whether the caller has a manager role.
app.get('/api/management/stock-report', (req, res) => {
  const rows = db.prepare('SELECT sku, name, quantity, unit_price FROM products ORDER BY name').all();
  res.json({ generatedAt: new Date().toISOString(), items: rows });
});

module.exports = app;
