import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem,clearAllItem} from "./redux/CartSlice";
import "./cart.css"
import Header from "./Header";
import Footer from "./Footer";

function Cart() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // Total price calculate
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (

   <div>
     <Header></Header>

    <div className="cart-container">
      <h2>Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty 😢</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.thumbnail} alt={item.name} />
              <div className="item-details">
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
              </div>
              <button
                className="remove-btn"
                onClick={() => dispatch(removeItem(item.id))}
              >
                Remove
              </button>
            </div>
          ))}

          <div className="cart-footer">
            <h3>Total: ₹{totalPrice}</h3>
            <button
              className="clear-btn"
              onClick={() => dispatch(clearAllItem())}
            >
              Clear Cart
            </button>

            <Footer></Footer>
          </div>
        </>
      )}
    </div>
       </div>
  );
}

export default Cart;
