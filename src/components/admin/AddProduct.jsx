import React, { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

export default function AddProduct() {
  const [id, setId] = useState(undefined);

  const [data, setData] = useState({
    name: "",
    category: "",
    price: "",
    discountPrice: "",
    rating: "",
    image: "",
    description: "",
    stock: "",
    isFeatured: "",
  });

  const [newData, setNewData] = useState([]);

  function handleChange(event) {
    setData({ ...data, [event.target.id]: event.target.value });
    console.log(event.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (id === undefined) {
      axios
        .post(
          "https://694a6ee026e8707720657154.mockapi.io/myapi/products/",
          data,
        )
        .then((res) => {
          console.log(res.data);

          setData({
            name: "",
            category: "",
            price: "",
            discountPrice: "",
            rating: "",
            image: "",
            description: "",
            stock: "",
            isFeatured: "",
          });
          loadData();
        });
    } else {
      axios
        .put(
          "https://694a6ee026e8707720657154.mockapi.io/myapi/products/" + id,
          data,
        )
        .then((res) => {
          console.log(res.data);
          setData({
            name: "",
            category: "",
            price: "",
            discountPrice: "",
            rating: "",
            image: "",
            description: "",
            stock: "",
            isFeatured: "",
          });
          setId(undefined);
          loadData();
        });
    }
  }
  function loadData() {
    axios
      .get("https://694a6ee026e8707720657154.mockapi.io/myapi/products/")
      .then((res) => {
        console.log(data);
        setNewData(res.data);
      });
  }

  useEffect(() => {
    loadData();
  }, []);

  function handleDelete(id) {
    console.log(id);
    axios 
      .delete(
        "https://694a6ee026e8707720657154.mockapi.io/myapi/products/" + id,
      )
      .then((res) => {
        console.log(res.data);
        loadData();
      });
  }

  function handleUpdate(id) {
    setId(id);

    axios
      .get("https://694a6ee026e8707720657154.mockapi.io/myapi/products/" + id)
      .then((res) => {
        console.log(res.data);

        setData({
          name: res.data.name,
          category: res.data.category,
          price: res.data.price,
          discountPrice: res.data.discountPrice,
          rating: res.data.rating,
          image: res.data.image,
          description: res.data.description,
          stock: res.data.stock,
          isFeatured: isFeatured,
        });
      });
  }

  return (
    <>
      <h1 className="text-center">Add Product</h1>
      <hr></hr>
      <div className="container">
        <div className="row">
          {/* Registration Form */}
          <div className="col-lg-5">
            <section>
              <form>
                <div className="row gy-2 overflow-hidden">
                  <div className="col-12">
                    <div className="form-floating mb-3">
                      <input
                        value={data.name}
                        onChange={handleChange}
                        type="text"
                        className="form-control"
                        name="name"
                        id="name"
                        required
                      />
                      <label htmlFor="name" className="form-label">
                        Product name
                      </label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating mb-3">
                      <input
                        value={data.category}
                        onChange={handleChange}
                        type="text"
                        className="form-control"
                        id="category"
                        placeholder="category"
                        required
                      />
                      <label htmlFor="category" className="form-label">
                        Category
                      </label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating mb-3">
                      <input
                        value={data.price}
                        onChange={handleChange}
                        type="number"
                        className="form-control"
                        id="price"
                        placeholder="price"
                        required
                      />
                      <label htmlFor="price" className="form-label">
                        Price
                      </label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating mb-3">
                      <input
                        value={data.discountPrice}
                        onChange={handleChange}
                        type="number"
                        className="form-control"
                        id="disccountPrice"
                        placeholder="discountPrice"
                        required
                      />
                      <label className="form-label">Discount Price</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating mb-3">
                      <input
                        value={data.rating}
                        onChange={handleChange}
                        type="number"
                        className="form-control"
                        id="rating"
                        placeholder="Rating"
                        required
                      />
                      <label className="form-label">Rating</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating mb-3">
                      <input
                        value={data.image}
                        onChange={handleChange}
                        type="text"
                        className="form-control"
                        id="image"
                        placeholder="image"
                        required
                      />
                      <label className="form-label">Image</label>
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-floating mb-3">
                      <input
                        value={data.description}
                        onChange={handleChange}
                        type="text"
                        className="form-control"
                        id="description"
                        placeholder="description"
                        required
                      />
                      <label className="form-label">description</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating mb-3">
                      <input
                        value={data.stock}
                        onChange={handleChange}
                        type="number"
                        className="form-control"
                        id="stock"
                        placeholder="stock"
                        required
                      />
                      <label className="form-label">stock</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating mb-3">
                      <input
                        value={data.isFeatured}
                        onChange={handleChange}
                        type="text"
                        className="form-control"
                        id="isFeatured"
                        placeholder="isFeatured"
                        required
                      />
                      <label className="form-label">isFeatured</label>
                    </div>
                  </div>
                  {/* name: "",
            category: "",
            price: "",
            discountPrice: "",
            rating: "",
            image: "",
            description: "",
            stock: "",
            isFeatured: "",
           */}

                  <div className="col-12">
                    <div className="d-grid my-3">
                      <button
                        onClick={handleSubmit}
                        className="btn btn-primary btn-lg"
                        type="submit"
                      >
                        Add Product
                      </button>
                    </div>
                  </div>
                  <div className="col-12"></div>
                </div>
              </form>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
