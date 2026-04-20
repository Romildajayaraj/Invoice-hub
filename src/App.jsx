import { useState } from "react";
import InvoiceForm from "./components/InvoiceForm";
import ItemTable from "./components/ItemTable";
import InvoicePreview from "./components/InvoicePreview";
import DownloadButton from "./components/DownloadButton";

function App() {
  const [items, setItems] = useState([]);
  const updateItem = (index, updatedItem) => {
  const newItems = [...items];
  newItems[index] = updatedItem;
  setItems(newItems);
};

  const [client, setClient] = useState({
    name: "",
    address: "",
    invoiceNo: "0001",
    date: "",
  });

  const addItem = (item) => {
    setItems([...items, item]);
  };

  const deleteItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  return (
    
    <div className="min-h-screen bg-gradient-to-br from-purple-400 to-pink-400 p-6">


<nav className="px-6 py-4 rounded-2xl mb-10 flex justify-between items-center shadow-lg border border-white/100">
  <div className="flex items-center">
    <img 
    src="images/logo.png" 
    alt="logo" 
    className="w-6 h-6 ml-2 rounded-3xl" 
  />
  <h1 className="text-2xl ml-2 font-bold text-white">
    Invoice Builder
  </h1>
  
</div>
  

  <p className="text-l text-black-500 font-medium">
    Create • Manage • Download
  </p>
</nav>


      <div className="grid md:grid-cols-2 gap-6">

        <div className="space-y-4">
          <InvoiceForm
            addItem={addItem}
            client={client}
            setClient={setClient}
          />

          <ItemTable items={items} deleteItem={deleteItem} updateItem={updateItem} />
        </div>

        <div>
          <InvoicePreview client={client} items={items} />
          <DownloadButton />
        </div>

      </div>
    </div>
    
  );
}

export default App;