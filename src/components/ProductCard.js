import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div style={styles.card}>
      <img src={product.image} alt={product.name} style={styles.image} />
      <h3>{product.name}</h3>
      <p style={styles.price}>₹{product.price}</p>
      <button style={styles.button} onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

const styles = {
  card: {
    borderRadius: "12px",
    padding: "15px",
    margin: "15px",
    width: "200px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    backgroundColor: "white"
  },
  image: {
    width: "100px",
    height: "100px",
    objectFit: "contain"
  },
  price: {
    color: "#2e7d32",
    fontWeight: "bold"
  },
  button: {
    backgroundColor: "#ff9800",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default ProductCard;