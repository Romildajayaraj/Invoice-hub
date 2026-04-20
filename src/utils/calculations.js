export const calculateSubtotal = (items) =>
  items.reduce((acc, item) => acc + item.quantity * item.rate, 0);

export const calculateTax = (subtotal) => subtotal * 0.18;

export const calculateTotal = (subtotal, tax) => subtotal + tax;