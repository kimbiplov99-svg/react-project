import { useState } from "react";

function AddProduct({ addProduct }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      id: Date.now(),
      title,
      price,
      image: "https://via.placeholder.com/150"
    };

    addProduct(newProduct);
    setTitle("");
    setPrice("");
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Product name"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={e => setPrice(e.target.value)}
        required
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddProduct;