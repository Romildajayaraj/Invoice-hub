import { useState } from "react";

export default function InvoiceForm({ addItem, client, setClient }) {
  const [item, setItem] = useState({
    description: "",
    quantity: "",
    rate: "",
  });

  // 🔥 Auto calculate amount
  const amount =
    item.quantity && item.rate
      ? Number(item.quantity) * Number(item.rate)
      : 0;

  const handleAdd = () => {
    if (!item.description || !item.quantity || !item.rate) {
      alert("⚠️ Please fill all item fields");
      return;
    }

    addItem({
      description: item.description,
      quantity: Number(item.quantity),
      rate: Number(item.rate),
      amount: amount, // ✅ store calculated amount
    });

    setItem({ description: "", quantity: "", rate: "" });

    alert("✅ Item added successfully!");
  };

  return (
    <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl space-y-6">

      {/* CLIENT DETAILS */}
      <h2 className="text-xl font-bold text-purple-700">👤 Client Details</h2>

      <div className="grid md:grid-cols-2 gap-4">
        <input
          placeholder="Client Name"
          value={client.name}
          onChange={(e) =>
            setClient({ ...client, name: e.target.value })
          }
          className="w-full p-3 rounded-lg border"
        />

        <input
          placeholder="Address"
          value={client.address}
          onChange={(e) =>
            setClient({ ...client, address: e.target.value })
          }
          className="w-full p-3 rounded-lg border"
        />

        <input
          placeholder="Invoice No"
          value={client.invoiceNo}
          onChange={(e) =>
            setClient({ ...client, invoiceNo: e.target.value })
          }
          className="w-full p-3 rounded-lg border"
        />

        <input
          type="date"
          value={client.date}
          onChange={(e) =>
            setClient({ ...client, date: e.target.value })
          }
          className="w-full p-3 rounded-lg border"
        />
      </div>

      {/* ITEM SECTION */}
      <h2 className="text-xl font-bold text-purple-700"> Add Items</h2>

      <input
        placeholder="Item Description"
        value={item.description}
        onChange={(e) =>
          setItem({ ...item, description: e.target.value })
        }
        className="w-full p-3 rounded-lg border"
      />

      <div className="grid grid-cols-3 gap-4">
        <input
          type="number"
          placeholder="Quantity"
          value={item.quantity}
          onChange={(e) =>
            setItem({ ...item, quantity: e.target.value })
          }
          className="w-full p-3 rounded-lg border"
        />

        <input
          type="number"
          placeholder="Unit Price"
          value={item.rate}
          onChange={(e) =>
            setItem({ ...item, rate: e.target.value })
          }
          className="w-full p-3 rounded-lg border"
        />

        {/* 🔥 AUTO AMOUNT FIELD */}
        <input
          type="text"
          value={amount}
          readOnly
          className="w-full p-3 rounded-lg border bg-gray-100 font-semibold"
        />
      </div>

      <button
        onClick={handleAdd}
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transition"
      >
        ➕ Add Item
      </button>

    </div>
  );
}