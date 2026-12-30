const app = require('./app');
const PORT = Number(process.env.PORT || 3000);
app.listen(PORT, '127.0.0.1', () => {
  console.log(`Industry Inventory Lab: http://127.0.0.1:${PORT}`);
  console.log('INTENTIONALLY VULNERABLE TRAINING SOFTWARE — LOCAL LAB USE ONLY.');
});
