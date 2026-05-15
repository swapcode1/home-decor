import axios from "axios";
import { Strikethrough } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { storeAddToCart } from "../features/cart/cartSlice";
import { useDispatch } from "react-redux";
function Product() {
  const { id } = useParams(); // ⭐ URL मधून id
  const [product, setProduct] = useState(null);
  let dispatch = useDispatch();
  useEffect(() => {
    axios
      .get(`https://694a6ee026e8707720657154.mockapi.io/myapi/products/${id}`)
      .then((res) => setProduct(res.data));
  }, [id]);
  console.log("ADDING TO CART:", product);
  if (!product) return <p>Loading...</p>;

  return (
    <div className="row">
      <div className="card col-lg-5">
        <img src={product.image} style={{ height: 500, width: 500 }} />
      </div>
      <div className=" col-lg-7">
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <s>₹{product.price}</s>
        <h3>₹{product.discountPrice}</h3>
        <h3>{product.rating}⭐</h3>
        <p>Instock:{product.stock}</p>
        {/* <button className="btn  w-50">Buy Now</button> */}

        <button
          onClick={() => dispatch(storeAddToCart(product))}
          className="btn-primary text-white px-4 py-2 mt-2 rounded"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default Product;
