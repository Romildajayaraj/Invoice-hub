import { useState } from "react";

export default function ItemTable({ items, deleteItem, updateItem}) {
  const [editIndex, setEditIndex] = useState(null);
  const [editItem, setEditItem] = useState({});

  const startEdit = (index) => {
    setEditIndex(index);
    setEditItem(items[index]);
  };

  const saveEdit = () => {
    updateItem(editIndex, {
      ...editItem,
      quantity: Number(editItem.quantity),
      rate: Number(editItem.rate),
      amount: Number(editItem.quantity) * Number(editItem.rate),
    });

    setEditIndex(null);
    alert("✅ Item updated!");
  };

  return (
    <div className="bg-white/90 p-6 rounded-2xl shadow-xl">
      <h2 className="text-xl font-bold mb-4 text-purple-700">Items</h2>

      {items.length === 0 ? (
        <p className="text-gray-500 text-center">No items added 🚫</p>
      ) : (
        <table className="w-full text-center">
          
          <thead className="bg-purple-100">
            <tr>
              <th>Description</th>
              <th>Qty</th>
              <th>Rate</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item, i) => (
              <tr key={i} className="border-b">

                {/* EDIT MODE */}
                {editIndex === i ? (
                  <>
                    <td>
                      <input
                        value={editItem.description}
                        onChange={(e) =>
                          setEditItem({
                            ...editItem,
                            description: e.target.value,
                          })
                        }
                        className="border p-1 rounded"
                      />
                    </td>

                    <td>
                      <input
                        type="number"
                        value={editItem.quantity}
                        onChange={(e) =>
                          setEditItem({
                            ...editItem,
                            quantity: e.target.value,
                          })
                        }
                        className="border p-1 rounded w-16"
                      />
                    </td>

                    <td>
                      <input
                        type="number"
                        value={editItem.rate}
                        onChange={(e) =>
                          setEditItem({
                            ...editItem,
                            rate: e.target.value,
                          })
                        }
                        className="border p-1 rounded w-20"
                      />
                    </td>

                    <td>
                      ₹
                      {editItem.quantity * editItem.rate || 0}
                    </td>

                    <td className="space-x-2">
                      <button
                        onClick={saveEdit}
                        className="bg-green-500 text-white px-2 py-1 rounded"
                      >
                        Save
                      </button>

                      <button
                        onClick={() => setEditIndex(null)}
                        className="bg-gray-400 text-white px-2 py-1 rounded"
                      >
                        Cancel
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    {/* NORMAL VIEW */}
                    <td>{item.description}</td>
                    <td>{item.quantity}</td>
                    <td>₹{item.rate}</td>
                    <td>₹{item.amount}</td>

                    <td className="space-x-2">
                      <button
                        onClick={() => startEdit(i)}
                        className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => {
                          deleteItem(i);
                          alert("❌ Item deleted");
                        }}
                        className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}

              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}