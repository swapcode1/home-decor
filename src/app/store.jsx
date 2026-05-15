// import { configureStore } from "@reduxjs/toolkit";
// import cartReducer from "../features/cart/cartSlice";
// export const store = configureStore({
//   reducer: {
//     cart: cartReducer,
//   },
// });
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice";
import fromReducer from "./fromSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    form: fromReducer,
  },
});
