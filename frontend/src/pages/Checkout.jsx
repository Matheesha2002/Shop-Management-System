import { useState } from "react";
import { useCart } from "../context/CartContext";
import api from "../services/api";

function Checkout() {
  const { totalPrice, cartItems, clearCart } = useCart();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !address || !phone) {
      setMessage("Please fill all fields.");
      return;
    }

    if (cartItems.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        customerName: name,
        address,
        phone,
        items: cartItems,
        totalAmount: totalPrice
      };

      const res = await api.post("/orders", payload);

      setMessage(`Order placed successfully! Order ID: ${res.data.orderId}`);
      clearCart();
      setName("");
      setAddress("");
      setPhone("");
    } catch (error) {
      console.error(error);
      setMessage("Failed to place order.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1>Checkout</h1>

      <form className="checkout-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Your Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <h3>Total: Rs. {totalPrice}</h3>

        <button type="submit" disabled={loading}>
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </form>

      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default Checkout;