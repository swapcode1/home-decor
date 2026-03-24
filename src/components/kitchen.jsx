import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import axios from "axios";
import SkeletonCard from "./SkeletonCard";
function kitchen() {
  const products1 = [
    {
      id: 1,
      title: "Classic Pendant Light",
      price: "₹1,299",
      image: "../src/assets/kitchen/crockery-set.jpg",
    },
    {
      id: 2,
      title: "Modern Wall Light",
      price: "₹999",
      image: "../src/assets/kitchen/mugs.jpg",
    },
    {
      id: 3,
      title: "Vintage Hanging Lamp",
      price: "₹1,599",
      image: "../src/assets/kitchen/wooden-set.jpg",
    },
    {
      id: 4,
      title: "Vintage Hanging Lamp",
      price: "₹1,599",
      image: "../src/assets/kitchen/wooden-set.jpg",
    },
  ];

  const navigate = useNavigate();

  const handleButtonClick = () => {
    navigate("/product"); // Navigates to the '/profile' route
  };

  //   return (
  //     <div className="">
  //       <h2 className="mb-4 text-center">Kitchen</h2>

  //       <div className="row row-cols-1 row-cols-md-4 row-cols-sm-2 container mx-auto">
  //         {products.map((item) => (
  //           <div className="col-mb-4 mb-4" key={item.id}>
  //             <div className="card h-100">
  //               <img src={item.image} className="card-img-top" alt={item.title} />

  //               <div className="card-body">
  //                 <h5 className="card-title">{item.title}</h5>
  //                 <p className="card-text">{item.price}</p>

  //                 <button
  //                   onClick={handleButtonClick}
  //                   className="btn btn-primary w-100"
  //                 >
  //                   View Details
  //                 </button>
  //               </div>
  //             </div>
  //           </div>
  //         ))}
  //       </div>
  //     </div>
  //   );
  // }
  // export default kitchen;

  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://694a6ee026e8707720657154.mockapi.io/myapi/products/")
      .then((res) => {
        const kitchenProducts = res.data.filter(
          (item) => item.category === "kitchen",
        );
        setProducts(kitchenProducts);
      });
  }, []);
  if (!product) return <p>Loading...</p>;
  return (
    <div className="container">
      <h2 className="my-4">Kitchen</h2>

      <div className="row row-cols-1 row-cols-md-4 g-4">
        <div className="product-grid">
          {loading
            ? Array(6)
                .fill()
                .map((_, index) => <SkeletonCard key={index} />)
            : products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>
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

export default kitchen;
