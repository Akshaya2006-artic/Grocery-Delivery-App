import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleOrder = () => {
    alert("Order Placed Successfully!");
    navigate("/tracking");
  };

  return (
    <div style={styles.container}>
      <h2>🧾 Order Summary</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div style={styles.card}>
          {cart.map((item, index) => (
            <div key={index} style={styles.row}>
              <span>{item.name}</span>
              <span>₹{item.price}</span>
            </div>
          ))}

          <hr />

          <div style={styles.totalRow}>
            <strong>Total Amount:</strong>
            <strong>₹{total}</strong>
          </div>
        </div>
      )}

      <button style={styles.button} onClick={handleOrder}>
        Place Order
      </button>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    textAlign: "center"
  },
  card: {
    maxWidth: "400px",
    margin: "20px auto",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)"
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    margin: "8px 0"
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
    fontSize: "18px",
    color: "#2e7d32"
  },
  button: {
    marginTop: "20px",
    padding: "10px 18px",
    backgroundColor: "#ff9800",
    border: "none",
    borderRadius: "6px",
    color: "white",
    fontSize: "16px",
    cursor: "pointer"
  }
};

export default Checkout;