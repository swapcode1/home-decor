// import React, { useEffect } from "react";

// function Product() {
//   const [id, setId] = useState(undefined);
//   const [newData, setNewData] = useState([]);

//   useEffect(() => {
//     axios
//       .get("https://694a6ee026e8707720657154.mockapi.io/myapi/user/")
//       .then((res) => {
//         setNewData(res.data);
//       })
//       .catch((err) => console.log(err));
//   }, []);

//   return (
//     <>
//       <h1>product</h1>
//       <div className="row row-cols-1 row-cols-md-4 g-4">
//         {newData.map((item) => (
//           <div className="card" key={item.id}>
//             <div className="card h-100">
//               <img src={item.image} className="card-img-top" />
//               <div className="card-body text-center">
//                 <h5>{item.name}</h5>
//                 <p>₹{item.discountPrice}</p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </>
//   );
// }
// export default Product;
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function Products() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     axios
//       .get("https://694a6ee026e8707720657154.mockapi.io/myapi/products/")
//       .then((res) => {
//         setProducts(res.data);
//       })
//       .catch((err) => console.log(err));
//   }, []);

//   return (
//     <div className="products">
//       {products.map((product) => (
//         <div className="card" key={product.id}>
//           <div className="row">
//             <div className="container col-lg-6">
//               <img height="500px" src={product.image} alt={product.name} />
//             </div>
//             <div className="col-lg-6">
//               <h3>{product.name}</h3>
//               <p>₹{product.price}</p>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Products;
import axios from "axios";
import { Strikethrough } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { storeAddToCart } from "../features/cart/CartSlice";
function Product() {
  const { id } = useParams(); // ⭐ URL मधून id
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://694a6ee026e8707720657154.mockapi.io/myapi/products/${id}`)
      .then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="row">
      <div className="card col-lg-6">
        <img src={product.image} />
      </div>
      <div className=" col-lg-6">
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <s>₹{product.price}</s>
        <h3>₹{product.discountPrice}</h3>
        <h3>{product.rating}⭐</h3>
        <p>Instock:{product.stock}</p>
        <button className="btn btn-primary w-50">Buy Now</button>
        <br />
        <br></br>
        <button
          onClick={() => dispatch(storeAddToCart(product))}
          className="bg-black text-white px-4 py-2 mt-2 rounded"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default Product;
