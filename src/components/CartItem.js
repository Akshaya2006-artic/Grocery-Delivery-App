function CartItem({ item }) {
  return (
    <div style={styles.card}>
      <img src={item.image} alt={item.name} style={styles.image} />

      <div style={styles.details}>
        <h3 style={styles.name}>{item.name}</h3>
        <p style={styles.price}>Price: ₹{item.price}</p>
      </div>
    </div>
  );
}

const styles = {
  card: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#ffffff",
    margin: "12px auto",
    padding: "14px",
    maxWidth: "500px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)"
  },
  image: {
    width: "90px",
    height: "90px",
    objectFit: "contain",
    marginRight: "18px",
    borderRadius: "8px",
    backgroundColor: "#f1f8e9",
    padding: "6px"
  },
  details: {
    display: "flex",
    flexDirection: "column"
  },
  name: {
    margin: "0 0 6px 0",
    color: "#2e7d32"
  },
  price: {
    margin: 0,
    fontWeight: "bold",
    color: "#444"
  }
};

export default CartItem;