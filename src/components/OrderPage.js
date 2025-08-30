import React, { useState } from "react";

function OrderPage() {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    product: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Order placed successfully!\n\nName: ${formData.name}\nProduct: ${formData.product}\nAddress: ${formData.address}\nPhone: ${formData.phone}`);
    setFormData({ name: "", address: "", phone: "", product: "" });
  };

  return (
    <section className="order-page">
      <h2>Place Your Order</h2>
      <form onSubmit={handleSubmit} className="order-form">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="product"
          placeholder="Product Name"
          value={formData.product}
          onChange={handleChange}
          required
        />
        <textarea
          name="address"
          placeholder="Delivery Address"
          value={formData.address}
          onChange={handleChange}
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <button type="submit">Confirm Order</button>
      </form>
    </section>
  );
}

export default OrderPage;
