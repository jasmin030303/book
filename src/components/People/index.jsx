import axios from "axios";
import React, { useState } from "react";

const People = () => {
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  async function postProduct() {
    let newProduct = {
      img: url,
      title: name,
      category: category,
      price: price,
      description: description,
      quantity: 1,
    };
    await axios.post(
      "https://api-crud.elcho.dev/api/v1/a9f53-71966-b50f1/books",
      newProduct
    );
  }

  return (
    <section id="people">
      <div className="container">
        <div className="people">
          <div className="people--block">
            <input
              type="text"
              placeholder="Upload photo"
              className="people--block__photo"
              onChange={(e) => setUrl(e.target.value)}
            />
            <input
              type="text"
              placeholder="Product Name"
              className="people--block__name"
              onChange={(e) => setName(e.target.value)}
            />
            <div className="people--block__card">
              <select onChange={(e) => setCategory(e.target.value)}>
                <option value="Category">Category</option>
                <option value="Детектив">Детектив</option>
                <option value="Фантастика">Фантастика</option>
                <option value="Приключения">Приключения</option>
                <option value="Научная">Научная</option>
              </select>
              <input
                type="text"
                placeholder="Price"
                className="people--block__card--price"
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
            <textarea
              placeholder="Product description"
              onChange={(e) => setDescription(e.target.value)}
            />
            <button onClick={() => postProduct()}>Save</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default People;
