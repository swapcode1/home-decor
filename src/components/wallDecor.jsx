// export default function wallDecor() {
const products = [
  {
    id: 1,
    title: "Minimalist Metal Wall Sculpture",
    price: "₹1,299",
    image: "https://i.ibb.co/xKQzkT8v/w1.png",
  },
  {
    id: 2,
    title: "Macrame Wall Hanging",
    price: "₹999",
    image: "https://i.ibb.co/xKQzkT8v/w1.png",
  },
  {
    id: 3,
    title: "Botanical Framed Prints",
    price: "₹1,599",
    image: "https://i.ibb.co/NgVjHfsz/w2.png",
  },
  {
    id: 4,
    title: "Botanical Framed Prints",
    price: "₹1,599",
    image: "https://i.ibb.co/NgVjHfsz/w2.png",
  },
];

//   return (
//     // <div className="container-fluid mt-4">
//     //   <h2 className="mb-4 text-center">Walldecor</h2>
//     //   <div className="row row-cols-1 row-cols-4 row-cols-sm-2 container mx-auto">
//     //     {products.map((item) => (
//     //       <div className="col-mb-4 mb-4" key={item.id}>
//     //         <div className="card h-100">
//     //           <img src={item.image} className="card-img-top" alt={item.title} />

//     //           <div className="card-body">
//     //             <h5 className="card-title">{item.title}</h5>
//     //             <p className="card-text">{item.price}</p>

//     //             <button className="btn btn-primary w-100">View Details</button>
//     //           </div>
//     //         </div>
//     //       </div>
//     //     ))}
//     //   </div>
//     // </div>
//     ///compare this two codes and tell me what is wrong?
//     <div className="container-fluid mt-4">
//       <h2 className="mb-4 text-center">Wall Decor</h2>
//       <div className="row row-cols-1 row-cols-md-4 row-cols-sm-2 container mx-auto">
//         {products.map((item) => (
//           <div className="col-mb-4 mb-4" key={item.id}>
//             <div className="card h-100">
//               <img src={item.image} className="card-img-top" alt={item.title} />

//               <div className="card-body">
//                 <h5 className="card-title">{item.title}</h5>
//                 <p className="card-text">{item.price}</p>

//                 <button className="btn btn-primary w-100">View Details</button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function wallDecor() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    axios
      .get("https://694a6ee026e8707720657154.mockapi.io/myapi/products/")
      .then((res) => {
        const wallDecorProducts = res.data.filter(
          (item) => item.category === "walldecor",
        );
        setProducts(wallDecorProducts);
      });
  }, []);

  return (
    <div className="container">
      <h2 className="my-4">Wall Decor</h2>

      <div className="row row-cols-1 row-cols-md-4 g-4">
        {products.map((item) => (
          <div key={item.id} onClick={() => navigate(`/product/${item.id}`)}>
            <div className="col" key={item.id}>
              <div className="card h-100">
                <img src={item.image} className="card-img-top" />
                <div className="card-body text-center">
                  <h5>{item.name}</h5>
                  <p>₹{item.discountPrice}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default wallDecor;
