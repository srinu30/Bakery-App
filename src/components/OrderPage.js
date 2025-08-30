import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // <-- import navigate

function OrderPage() {
  const navigate = useNavigate(); // <-- initialize navigate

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

    // Show confirmation alert
    alert(
      `Order placed successfully!\n\nName: ${formData.name}\nProduct: ${formData.product}\nAddress: ${formData.address}\nPhone: ${formData.phone}`
    );

    // Reset form
    setFormData({ name: "", address: "", phone: "", product: "" });

    // Navigate to Home page
    navigate("/"); // <-- redirects to Home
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
