import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import product from "../Product";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { useNavigate } from "react-router-dom";
function AllProducts() {
  const [id, setId] = useState(undefined);
  const navigate = useNavigate();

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

  useEffect(() => {
    loadData();
  }, []);

  return (
    <>
      <h1 className="title text-center">allProducts</h1>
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
    </>
  );
}
export default AllProducts;
