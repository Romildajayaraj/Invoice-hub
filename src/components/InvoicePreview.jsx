import {
  calculateSubtotal,
  calculateTax,
  calculateTotal,
} from "../utils/calculations";

export default function InvoicePreview({ client, items }) {
  const subtotal = calculateSubtotal(items);
  const tax = calculateTax(subtotal);
  const total = calculateTotal(subtotal, tax);

  return (
    <div
  id="invoice"
  className="bg-white text-black p-8 rounded-xl shadow w-full max-w-[800px] mx-auto"
>
  <div className="flex justify-between border-b pb-3 mb-4">
    <h2 className="text-2xl font-bold text-purple-700">Invoice</h2>
    <p className="text-gray-500">{client.date}</p>
  </div>

  <p><b>Invoice No:</b> {client.invoiceNo}</p>

  <div className="mt-3">
    <p className="font-semibold">Billed To:</p>
    <p>{client.name}</p>
    <p>{client.address}</p>
  </div>

  <table className="w-full mt-4 text-center">
    <thead className="bg-gray-100">
      <tr>
        <th>Description</th>
        <th>Qty</th>
        <th>Rate</th>
        <th>Amount</th>
      </tr>
    </thead>

    <tbody>
      {items.map((item,i)=>(
        <tr key={i}>
          <td>{item.description}</td>
          <td>{item.quantity}</td>
          <td>₹{item.rate}</td>
          <td>₹{item.quantity*item.rate}</td>
        </tr>
      ))}
    </tbody>
  </table>

  <div className="text-right mt-4">
    <p>Subtotal: ₹{subtotal}</p>
    <p>Tax (18%): ₹{tax}</p>
    <p className="text-xl font-bold text-green-600">
      Total: ₹{total}
    </p>
  </div>

</div>
  );
}