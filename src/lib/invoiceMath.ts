export type DraftInvoiceItem = {
  key: string;
  productId: number;
  productName: string;
  description: string;
  quantity: number;
  unit: string;
  price: number;
  gstRate: number;
  amount: number;
};

export function lineAmount(price: number, quantity: number) {
  return price * quantity;
}

export function calcSubtotal(items: DraftInvoiceItem[]) {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

export function calcCgst(items: DraftInvoiceItem[]) {
  return items.reduce((sum, item) => sum + (item.amount * item.gstRate) / 200, 0);
}

export function calcSgst(items: DraftInvoiceItem[]) {
  return calcCgst(items);
}

export function calcInvoiceTotal(items: DraftInvoiceItem[]) {
  const subtotal = calcSubtotal(items);
  return subtotal + calcCgst(items) + calcSgst(items);
}

export function formatInvoiceDate(d: Date) {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export function draftInvoiceNumber() {
  const y = new Date().getFullYear();
  const n = Math.floor(Math.random() * 900) + 100;
  return `INV-${y}-${n}`;
}