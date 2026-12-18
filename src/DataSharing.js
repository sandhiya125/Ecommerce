import React, { useState } from "react";
import axios from "axios";

const DataSharing = () => {
  const [storage, setStorage] = useState({
    id: sessionStorage.getItem("id") || "",
    name: sessionStorage.getItem("name") || "",
    price: sessionStorage.getItem("price") || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setStorage((prev) => ({
      ...prev,
      [name]: value,
    }));

    sessionStorage.setItem(name, value);
  };

  const clearData = () => {
    sessionStorage.removeItem("id");
    sessionStorage.removeItem("name");
    sessionStorage.removeItem("price");

    setStorage({
      id: "",
      name: "",
      price: "",
    });
  };

  const postData = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/addProduct", storage);
      alert("Product added successfully!");
      clearData();
    } catch (error) {
      console.log(error);
      alert("Product adding failed!");
    }
  };

  return (
    <form onSubmit={postData}>
      Id:
      <input name="id" onChange={handleChange} value={storage.id} />

      <br />

      Name:
      <input name="name" onChange={handleChange} value={storage.name} />

      <br />

      Price:
      <input name="price" onChange={handleChange} value={storage.price} />

      <br />

      <button type="submit">Submit</button>
      <button type="button" onClick={clearData}>Clear</button>
    </form>
  );
};

export default DataSharing;