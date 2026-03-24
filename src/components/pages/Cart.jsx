import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} from "../features/cart/cartSlice";

const Cart = () => {
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const totalAmount = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  if (items.length === 0) {
    return <h2 className="text-center mt-10">Your cart is empty</h2>;
  }

  return (
    <div className="p-6">
      {items.map((item) => (
        <div key={item.id} className="flex justify-between mb-4">
          <div>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
          </div>

          <div className="flex gap-2 items-center">
            <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
          </div>

          <button
            onClick={() => dispatch(removeFromCart(item.id))}
            className="text-red-500"
          >
            Remove
          </button>
        </div>
      ))}

      <h2 className="text-xl font-bold mt-6">Total: ₹{totalAmount}</h2>

      <button
        onClick={() => dispatch(clearCart())}
        className="bg-red-600 text-white px-4 py-2 mt-4 rounded"
      >
        Clear Cart
      </button>
    </div>
  );
};

export default Cart;
