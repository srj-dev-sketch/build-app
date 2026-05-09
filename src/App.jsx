import { useState } from "react";
import Headers from "./components/Section1/Headers.jsx";
import Cusbills from "./components/Section2/Cusbills.jsx";



function App() {
  const [items, setItems] = useState([
    { description: "",per: "1" ,quantity: 0, rate: 0 }
  ]);
  const [billNo, setBillNo] = useState(
  "INV-" + Math.floor(Math.random() * 10000)
);

  const [customerName, setCustomerName] = useState("");
  const [address, setAddress] = useState("");

 
  const addRow = () => {
    setItems([...items, { description: "", per: "1", quantity: 0, rate: 0 }]);
  };

  const deleteRow = (index) => {
  const updated = items.filter((_, i) => i !== index);
  setItems(updated);
};

  const handleChange = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const getTotal = () => {
    return items.reduce((total, item) => {
      return total + item.quantity * item.rate;
    }, 0);
  };
  
  return (
    <div className="max-w-4xl mx-auto rounded-2xl shadow-xl bg-white-200 p-8">
      <div className="max-w-6xl mx-auto bg-blue-100 shadow-2xl rounded-2xl p-8 border border-gray-200">
      <Headers/>
      <Cusbills
  billNo={billNo}
  customerName={customerName}
  setCustomerName={setCustomerName}
  address={address}
  setAddress={setAddress}
/>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Description</th>
            <th>Per</th>
            <th>Qty</th>
            <th>Rate</th>
            <th>Amount</th>
            <th>Action </th>
          </tr>
        </thead>

        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td className="p-2 w-[300px]">
                <input className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                   type="text"
                    placeholder="Enter item description"
                    className="border p-2 w-full rounded"
                  value={item.description}
                  onChange={(e) =>
                    handleChange(index, "description", e.target.value)
                  }
                />
              </td>
              <td>
                  <input className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="per"
                    value={item.per}
                    onChange={(e) =>
                      handleChange(index, "per", e.target.value)
                    }
                  />  

              </td>

              <td>
                <input 
                  placeholder="Qty"
                  type="number"
                  value={item.quantity}
                  onChange={(e) =>
                    handleChange(index, "quantity", Number(e.target.value))
                  }
                />
              </td>

              <td>
                <input
                  placeholder="Rate"
                  type="number"
                  value={item.rate}
                  onChange={(e) =>
                    handleChange(index, "rate", Number(e.target.value))
                  }
                />
              </td>

              <td>{item.quantity * item.rate}</td>
              <td>
              <button onClick={() => deleteRow(index)}>
               ❌
              </button>
</td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />

      <button onClick={addRow}>➕ Add Item</button>

      <h3>Total: ₹ {getTotal()}</h3>

      <button onClick={() => window.print()}>
        🖨️ Print Bill
      </button>

     </div>
    </div>
  );

}
export default App;