import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
export default function Lights() {
  const products1 = [
    {
      id: 1,
      title: "Classic Pendant Light",
      price: "₹1,299",
      image: "../src/assets/lighting/lamp1-1.png",
    },
    {
      id: 2,
      title: "Modern Wall Light",
      price: "₹999",
      image: "../src/assets/lighting/lamp2-1.png",
    },
    {
      id: 3,
      title: "Vintage Hanging Lamp",
      price: "₹1,599",
      image: "../src/assets/lighting/lamp3-1.png",
    },
    {
      id: 4,
      title: "Vintage Hanging Lamp",
      price: "₹1,599",
      image: "../src/assets/lighting/lamp3-1.png",
    },
  ];

  const navigate = useNavigate();

  const handleButtonClick = () => {
    navigate("/product");
  };

  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://694a6ee026e8707720657154.mockapi.io/myapi/products/")
      .then((res) => {
        const lightingProducts = res.data.filter(
          (item) => item.category === "lighting",
        );
        setProducts(lightingProducts);
      });
  }, []);

  return (
    <div className="container-fluid mt-4">
      <h2 className="mb-4 text-center">lighting</h2>

      <div className="row row-cols-1 row-cols-md-4 row-cols-sm-2 container mx-auto">
        {products.map((item) => (
          <div key={item.id} onClick={() => navigate(`/product/${item.id}`)}>
            <div className="col-mb-4 mb-4" key={item.id}>
              <div className="card h-100">
                <img
                  height="300px"
                  src={item.image}
                  className="card-img-top"
                  alt={item.title}
                />

                <div className="card-body">
                  <h5 className="card-title">{item.name}</h5>
                  <p className="card-text">{item.price}</p>

                  <button className="btn btn-primary mt-auto">
                    Add to cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
