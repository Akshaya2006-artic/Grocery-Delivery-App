import ProductCard from "../components/ProductCard";
import { products } from "../data";

function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center", color: "#2e7d32" }}>
        🛒 Grocery Items
      </h2>

      <div style={styles.grid}>
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center"
  }
};

export default Home;