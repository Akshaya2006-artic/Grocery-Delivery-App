import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={styles.nav}>
      <h2 style={styles.logo}>🛒 Grocery Mart</h2>
      <div>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/cart" style={styles.link}>Cart</Link>
        <Link to="/checkout" style={styles.link}>Checkout</Link>
      </div>
    </div>
  );
}

const styles = {
  nav: {
    padding: "15px 30px",
    background: "linear-gradient(to right, #43a047, #66bb6a)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "white",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)"
  },
  logo: {
    margin: 0
  },
  link: {
    color: "white",
    marginLeft: "20px",
    textDecoration: "none",
    fontWeight: "bold"
  }
};

export default Navbar;