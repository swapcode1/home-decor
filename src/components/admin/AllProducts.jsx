import { useEffect, useState } from "react";
import axios from "axios";
import product from "../Product";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { useNavigate } from "react-router-dom";
import { storeAddToCart } from "../../features/cart/cartSlice";
import { useDispatch } from "react-redux";
export default function AllProducts() {
  const [id, setId] = useState(undefined);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  // const [newData, setNewData] = useState([]);
  function loadData() {
    axios
      .get("https://694a6ee026e8707720657154.mockapi.io/myapi/products/")
      .then((res) => {
        console.log(data);
        setData(res.data);
      });
  }
  function addToCart(e, product) {
    e.preventDefault();
    let cartproduct = {
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1,
    };

    console.log(product);
    console.log(cartproduct);
    dispatch(storeAddToCart(cartproduct));
  }
  useEffect(() => {
    loadData();
  }, []);

  return (
    <>
      <h1 className="title text-center">All Products</h1>
      <hr></hr>
      <div className="container mx-auto">
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-4">
          {data.map((item) => (
            <div key={item.id} onClick={() => navigate(`/product/${item.id}`)}>
              <div className="col" key={item.id}>
                <div className="card h-100 shadow-sm">
                  <img
                    src={item.image}
                    className="card-img-top"
                    alt={item.name}
                    style={{ objectFit: "cover", height: "180px" }}
                  />

                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title text-center mb-3">{item.name}</h5>
                    <h5 className=" text-center mb-3">{item.rating}⭐</h5>
                    <p className="card-text text-center mb-3">
                      {item.description}
                    </p>
                    {/* <p className="card-title text-center mb-3">
                      In stock:{item.stock}
                    </p> */}
                    <button
                      onClick={(e) => addToCart(e, product)}
                      style={{ backgroundColor: "#88c8bc", color: "black" }}
                      className="btn btn-primary"
                    >
                      <i class="icon-shopping-cart"></i> Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
