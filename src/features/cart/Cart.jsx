// import React, { useEffect } from "react";
// import { Link } from "react-router-dom";
// import { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   storeAddToCart,
//   storeRemoveProduct,
//   incrementQuantity,
//   decrementQuantity,
//   setTotalAmount,
//   setDiscountAmount,
// } from "./cartSlice";

// export default function Cart() {
//   const [allTotal, setAllTotal] = useState(0);
//   const [coupon, setCoupon] = useState(0);
//   const [discount, setDiscount] = useState(0);

//   let [count, setCount] = useState(1);

//   let data = useSelector((state) => state.cart.products);
//   let dispatch = useDispatch();
//   console.log(data);

//   function removeProduct(e, product) {
//     e.preventDefault();
//     dispatch(storeRemoveProduct(product.id));
//   }
//   const cartState = useSelector((state) => state.cart);
//   console.log(cartState);
//   function handleIncrement(productId) {
//     alert(productId);
//     dispatch(incrementQuantity(productId));
//   }

//   function handleDecrement(productId) {
//     dispatch(decrementQuantity(productId));
//   }

//   useEffect(() => {
//     let total = 0;
//     data.forEach((item) => {
//       total += item.price * item.quantity;
//     });
//     setAllTotal(total);
//   }, [data]);

//   function handleCoupon() {
//     let promoCode = coupon.match(/(\d+)/);

//     if (promoCode) {
//       const discountValue = parseInt(promoCode[0]);
//       console.log(typeof discountValue);
//       setDiscount(discountValue);
//       console.log(discountValue);
//       dispatch(setDiscountAmount(discountValue));
//     }
//   }

//   //   const handlePayment = () => {
//   //     var options = {
//   //       //   key: "rzp_live_Ay9af2dQeUH8A6",
//   //       amount: allTotal * 100,
//   //       name: "Footware",
//   //       description: "Footware website purchase",
//   //       image: "https://www.abhijitgatade.com/assets/img/favicon.png",
//   //       order_id: "",
//   //       handler: function (response) {
//   //         console.log(response);
//   //         if (response.status_code == 200) {
//   //           alert("Payment successful");
//   //         } else {
//   //           alert("Payment Failed");
//   //         }
//   //       },
//   //       prefill: {
//   //         name: "",
//   //         email: "",
//   //         contact: "",
//   //       },
//   //       notes: {
//   //         address: "",
//   //       },
//   //       theme: {
//   //         color: "#3399cc",
//   //       },
//   //     };
//   //     var rzp1 = new window.Razorpay(options);
//   //     rzp1.open();
//   //   };

//   return (
//     <>
//       <div className="breadcrumbs">
//         <div className="container">
//           <div className="row">
//             <div className="col">
//               <p className="bread">
//                 <span>
//                   <a href="index.html">Home</a>
//                 </span>{" "}
//                 / <span>Shopping Cart</span>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="container">
//         <div className="row row-pb-lg">
//           <div className="col-md-12">
//             <div className="product-name d-flex">
//               <div className="col-lg-2 text-left px-4">
//                 <span>Product Details</span>
//               </div>
//               <div className="col-lg-2 text-center">
//                 <span>Price</span>
//               </div>
//               <div className="col-lg-2 text-center">
//                 <span>Quantity</span>
//               </div>
//               <div className="col-lg-2 text-center">
//                 <span>Total</span>
//               </div>
//               <div className="col-lg-2 text-center px-4">
//                 <span>Remove</span>
//               </div>
//             </div>
//             <hr></hr>
//             {data.map((eachData) => {
//               {
//                 /* allTotal += eachData.price * count; */
//               }
//               return (
//                 <div key={eachData.id} className="product-cart d-flex">
//                   <div className="product-cart d-flex">
//                     <div className="col-md-3">
//                       <div
//                         className="container"
//                         style={{ backgroundImage: `url(${eachData.image})` }}
//                       ></div>
//                       <div className="card-title">
//                         <h3>{eachData.title}</h3>
//                       </div>
//                     </div>
//                     <div className="text-center">
//                       <div className="title">
//                         <span className="price">₹ {eachData.price}</span>
//                       </div>
//                     </div>
//                     <div className="text-center">
//                       <div className="display-tc">
//                         <div className="d-flex">
//                           <button
//                             className="btn btn-primary"
//                             onClick={() => handleDecrement(eachData.id)}
//                           >
//                             -
//                           </button>
//                           <input
//                             type="text"
//                             name="quantity"
//                             className="form-control input-number text-center"
//                             value={eachData.quantity}
//                             min="1"
//                             max="100"
//                           />
//                           <button
//                             className="btn btn-primary"
//                             onClick={() => handleIncrement(eachData.id)}
//                           >
//                             +
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                     <div className="col-md-8 text-center">
//                       <div className="display-tc">
//                         <span className="price">
//                           ₹ {eachData.price * eachData.quantity}
//                         </span>
//                       </div>
//                     </div>
//                     <div className="col-lg-2 text-center">
//                       <div className="display-tc">
//                         <button
//                           className="btn btn-secondary"
//                           onClick={() => {
//                             dispatch(storeRemoveProduct(eachData.id));
//                             console.log("this is a eachdata id:", eachData.id);
//                           }}
//                         >
//                           X
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//         <div className="row row-pb-lg">
//           <div className="col-md-12">
//             <div className="total-wrap">
//               <div className="row">
//                 <div className="col-sm-8">
//                   <form action="#">
//                     <div className="row form-group">
//                       <div className="col-sm-9">
//                         <input
//                           onChange={(e) => {
//                             setCoupon(e.target.value);
//                           }}
//                           type="text"
//                           name="quantity"
//                           className="form-control input-number"
//                           placeholder="Your Coupon Number..."
//                         />
//                       </div>
//                       <div className="col-sm-3">
//                         <button
//                           onClick={handleCoupon}
//                           type="button"
//                           value="Apply Coupon"
//                           className="btn btn-primary"
//                         >
//                           Apply Coupon
//                         </button>
//                         <button
//                           onClick={() => setDiscount(0)}
//                           type="button"
//                           value="Apply Coupon"
//                           className="btn btn-primary"
//                         >
//                           Remove Coupon
//                         </button>
//                       </div>
//                     </div>
//                   </form>
//                 </div>
//                 <div className="col-sm-4 text-center">
//                   <div className="total">
//                     <div className="sub">
//                       <p>
//                         <span>Subtotal:</span> <span>₹ {allTotal}/-</span>
//                       </p>
//                       <p>
//                         <span>Delivery:</span> <span>₹ 0.00</span>
//                       </p>
//                       <p>
//                         <span>Discount:</span> <span>₹ {discount}.00</span>
//                       </p>
//                     </div>

//                     <div className="grand-total">
//                       <p>
//                         <span>
//                           <strong>Total:</strong>
//                         </span>{" "}
//                         <span>$450.00</span>
//                       </p>
//                       <p>
//                         <span>
//                           <strong>Total:</strong>
//                         </span>{" "}
//                         <span>₹ {allTotal - discount}/-</span>
//                       </p>
//                       <br />
//                       <div class="row">
//                         <div class="col-md-12 text-center">
//                           <Link to={"/checkout"} href="#">
//                             <button
//                               style={{
//                                 backgroundColor: "#88c8bc",
//                                 color: "black",
//                               }}
//                               class="btn btn-primary"
//                               onClick={() =>
//                                 dispatch(setTotalAmount(allTotal - discount))
//                               }
//                             >
//                               Proceed to Chekout
//                             </button>
//                           </Link>
//                         </div>
//                       </div>
//                       <button
//                         className="btn btn-success"
//                         onClick={(e) => {
//                           handlePayment();
//                         }}
//                       >
//                         Pay Now
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="row">
//               <div className="col-sm-8 offset-sm-2 text-center colorlib-heading colorlib-heading-sm">
//                 <h2>Related Products</h2>
//               </div>
//             </div>
//             <div className="row">
//               <div className="col-md-3 col-lg-3 mb-4 text-center">
//                 <div className="product-entry border">
//                   <a href="#" className="prod-img">
//                     <img
//                       src="images/item-1.jpg"
//                       className="img-fluid"
//                       alt="Free html5 bootstrap 4 template"
//                     />
//                   </a>
//                   <div className="desc">
//                     <h2>
//                       <a href="#">Women's Boots Shoes Maca</a>
//                     </h2>
//                     <span className="price">$139.00</span>
//                   </div>
//                 </div>
//               </div>
//               <div className="col-md-3 col-lg-3 mb-4 text-center">
//                 <div className="product-entry border">
//                   <a href="#" className="prod-img">
//                     <img
//                       src="images/item-2.jpg"
//                       className="img-fluid"
//                       alt="Free html5 bootstrap 4 template"
//                     />
//                   </a>
//                   <div className="desc">
//                     <h2>
//                       <a href="#">Women's Minam Meaghan</a>
//                     </h2>
//                     <span className="price">$139.00</span>
//                   </div>
//                 </div>
//               </div>
//               <div className="col-md-3 col-lg-3 mb-4 text-center">
//                 <div className="product-entry border">
//                   <a href="#" className="prod-img">
//                     <img
//                       src="images/item-3.jpg"
//                       className="img-fluid"
//                       alt="Free html5 bootstrap 4 template"
//                     />
//                   </a>
//                   <div className="desc">
//                     <h2>
//                       <a href="#">Men's Taja Commissioner</a>
//                     </h2>
//                     <span className="price">$139.00</span>
//                   </div>
//                 </div>
//               </div>
//               <div className="col-md-3 col-lg-3 mb-4 text-center">
//                 <div className="product-entry border">
//                   <a href="#" className="prod-img">
//                     <img
//                       src="images/item-4.jpg"
//                       className="img-fluid"
//                       alt="Free html5 bootstrap 4 template"
//                     />
//                   </a>
//                   <div className="desc">
//                     <h2>
//                       <a href="#">Russ Men's Sneakers</a>
//                     </h2>
//                     <span className="price">$139.00</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  incrementQuantity,
  decrementQuantity,
  storeRemoveProduct,
} from "./cartSlice";

const Cart = () => {
  const dispatch = useDispatch();

  const products = useSelector((state) => state.cart.products);

  // ✅ Safe total calculation
  const grandTotal = products.reduce((acc, item) => {
    return acc + Number(item.price) * Number(item.quantity);
  }, 0);

  if (products.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h3>Your cart is empty</h3>
      </div>
    );
  }
  console.log(products);
  return (
    <div className="container mt-5">
      <h2 className="mb-4">Shopping Cart</h2>

      {/* Header Row */}
      <div className="row fw-bold border-bottom pb-2 mb-3">
        <div className="col-md-2">Product</div>
        <div className="col-md-2 text-center">Title</div>
        <div className="col-md-2 text-center">Price</div>
        <div className="col-md-3 text-center">Quantity</div>
        <div className="col-md-2 text-center">Total</div>
        <div className="col-md-1 text-center">Remove</div>
      </div>

      {/* Cart Items */}
      {products.map((item) => {
        const itemTotal = Number(item.price) * Number(item.quantity);

        return (
          <div
            key={item.id}
            className="row align-items-center mb-3 border-bottom pb-3"
          >
            {/* Product */}
            <div className="col-md-2 d-flex align-items-center">
              <img
                src={item.image}
                alt={item.title}
                width="60"
                className="me-3"
              />
              <span>{item.title}</span>
            </div>
            <div className="col-md-2 text-center">asdhs{item.name}</div>
            {/* Price */}
            <div className="col-md-2 text-center">₹ {Number(item.price)}</div>

            {/* Quantity */}
            <div className="col-md-3 text-center">
              <div className="d-flex justify-content-center align-items-center">
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => dispatch(decrementQuantity(item.id))}
                >
                  -
                </button>

                <span className="mx-3">{item.quantity}</span>

                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => dispatch(incrementQuantity(item.id))}
                >
                  +
                </button>
              </div>
            </div>

            {/* Total */}
            <div className="col-md-2 text-center">₹ {itemTotal}</div>

            {/* Remove */}
            <div className="col-md-1 text-center">
              <button
                className="btn btn-danger btn-sm"
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                X
              </button>
            </div>
          </div>
        );
      })}

      {/* Grand Total Section */}
      <div className="row justify-content-end mt-4">
        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <h5>Total: ₹ {grandTotal}</h5>
            <button className="btn btn-primary mt-3 w-100">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
