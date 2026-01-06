import React, { useState } from "react";

const Bill = () => {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [items, setItems] = useState([]);

  
  const addItem = () => {
    if (productName.trim() === "" || productPrice.trim() === "") return;

    const newItem = {
      name: productName,
      price: Number(productPrice),
    };

    setItems([...items, newItem]);

    setProductName("");
    setProductPrice("");
  };

 
  const removeItem = (index) => {
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
  };


  const clearAll = () => setItems([]);


  const totalAmount = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={styles.container}>
      <h2>Simple Billing App</h2>

      <label>Product Name:</label>
      <input
        type="text"
        value={productName}
        onChange={(e) => setProductName(e.target.value)}
        style={styles.input}
      />

      <label>Product Price:</label>
      <input
        type="number"
        value={productPrice}
        onChange={(e) => setProductPrice(e.target.value)}
        style={styles.input}
      />

      <button onClick={addItem} style={styles.btn}>Add Item</button>

      <h3>Bill Items</h3>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.price}</td>
              <td>
                <button
                  onClick={() => removeItem(index)}
                  style={styles.removeBtn}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={clearAll} style={styles.btn}>Clear All</button>

      <h3>Total Amount: ₹ {totalAmount}</h3>
    </div>
  );
};


const styles = {
  container: {
    width: "350px",
    margin: "auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    marginTop: "20px",
    fontFamily: "Arial",
  },
  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #aaa",
  },
  btn: {
    padding: "8px 12px",
    marginBottom: "20px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginBottom: "20px",
  },
  removeBtn: {
    backgroundColor: "gray",
    color: "white",
    padding: "5px 8px",
    border: "none",
    cursor: "pointer",
    borderRadius: "4px",
  },
};

export default Bill;