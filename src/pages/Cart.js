import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";

function Cart() {
  const { cart } = useContext(CartContext);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>
      {cart.length === 0 ? <p>Cart is empty</p> :
        cart.map((item, index) => <CartItem key={index} item={item} />)}
    </div>
  );
}

export default Cart;