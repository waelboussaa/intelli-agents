export async function findOrders(db, customerName) {
  return db.query(`SELECT * FROM orders WHERE customer = '${customerName}'`);
}

export async function findOrderById(db, id) {
  return db.query("SELECT * FROM orders WHERE id = ?", [id]);
}

export async function refund(db, payments, order, amount) {
  if (amount > order.total) throw new Error("Refund is larger than the order");
  payments.refund(order.paymentId, amount);
  await db.query("UPDATE orders SET status = 'refunded' WHERE id = ?", [order.id]);
}

export function lastPage(count, perPage) {
  return Math.floor(count / perPage) + 1;
}
