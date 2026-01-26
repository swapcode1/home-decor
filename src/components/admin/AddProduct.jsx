import React, { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

export default function AddProduct() {
  const [id, setId] = useState(undefined);

  const [data, setData] = useState({
    name: "",
    surname: "",
    email: "",
    mobile: "",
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
          "https://694a6ee026e8707720657154.mockapi.io/myapi/products",
          data,
        )
        .then((res) => {
          console.log(res.data);

          setData({
            name: "",
            surname: "",
            email: "",
            mobile: "",
          });
          loadData();
        });
    } else {
      axios
        .put(
          "https://694a6ee026e8707720657154.mockapi.io/myapi/products" + id,
          data,
        )
        .then((res) => {
          console.log(res.data);
          setData({
            name: "",
            surname: "",
            email: "",
            mobile: "",
          });
          setId(undefined);
          loadData();
        });
    }
  }
  function loadData() {
    axios
      .get("https://694832d81ee66d04a44eef4e.mockapi.io/students")
      .then((res) => {
        console.log(data);
        setNewData(res.data);
      });
  }

  useEffect(() => {
    loadData();
  }, []);

  function handleDelete(id) {
    axios
      .delete("https://694a6ee026e8707720657154.mockapi.io/myapi/${id}")
      .then((res) => {
        console.log(res.data);
        loadData();
      });
  }

  function handleUpdate(id) {
    setId(id);

    axios
      .get("https://694a6ee026e8707720657154.mockapi.io/myapi")
      .then((res) => {
        console.log(res.data);

        setData({
          name: res.data.name,
          surname: res.data.surname,
          email: res.data.email,
          mobile: res.data.mobile,
        });
      });
  }

  return (
    <>
      <h1>hdnfsndvnv</h1>
      {/* <div className="container">
        <form>
          <div className="form-group">
            <label for="title">Email address</label>
            <input
              type="text"
              class="form-control"
              id="title"
              aria-describedby="emailHelp"
              placeholder="product title"
            />
          </div>
          <div className="form-group">
            <label for="category">Category</label>
            <input
              type="text"
              class="form-control"
              id="category"
              placeholder="Category"
            />
          </div>

          <div className="form-group">
            <label for="price">Price</label>
            <input
              type="number"
              class="form-control"
              id="category"
              placeholder="Price"
            />
          </div>

          <div className="form-group">
            <label for="MRP">MRP</label>
            <input
              type="number"
              class="form-control"
              id="MRP"
              placeholder="MRP"
            />
          </div>

          <div className="form-group">
            <label for="image">Image</label>
            <input
              type="text"
              class="form-control"
              id="image"
              placeholder="Image"
            />
          </div>

          <div class="form-group">
            <label for="color">color</label>
            <input
              type="text"
              class="form-control"
              id="color"
              placeholder="color"
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </form>
      </div>
     */}
      <div className="container">
        <div className="row">
          {/* Registration Form */}
          <div className="col-lg-5">
            <section>
              <div>
                <div>
                  <div>
                    <div>
                      <div>
                        {/* <a href="#!">
                            <img
                              src="https://igaptechnologies.com/assets/images/logo.png"
                              alt="BootstrapBrain Logo"
                              width="175"
                              height="57"
                            />
                          </a> */}

                        <form>
                          <div className="row gy-2 overflow-hidden">
                            <div className="col-12">
                              <div className="form-floating mb-3">
                                <input
                                  value={data.firstName}
                                  onChange={handleChange}
                                  type="text"
                                  className="form-control"
                                  name="firstName"
                                  id="firstName"
                                  placeholder="vky39@gmail.com"
                                  required
                                />
                                <label htmlFor="email" className="form-label">
                                  FirstName
                                </label>
                              </div>
                            </div>
                            <div className="col-12">
                              <div className="form-floating mb-3">
                                <input
                                  value={data.lastName}
                                  onChange={handleChange}
                                  type="text"
                                  className="form-control"
                                  id="lastName"
                                  placeholder="LastName"
                                  required
                                />
                                <label
                                  htmlFor="LastName"
                                  className="form-label"
                                >
                                  LastName
                                </label>
                              </div>
                            </div>
                            <div className="col-12">
                              <div className="form-floating mb-3">
                                <input
                                  value={data.email}
                                  onChange={handleChange}
                                  type="text"
                                  className="form-control"
                                  id="email"
                                  placeholder="email"
                                  required
                                />
                                <label htmlFor="email" className="form-label">
                                  Email
                                </label>
                              </div>
                            </div>
                            <div className="col-12">
                              <div className="form-floating mb-3">
                                <input
                                  value={data.mobile}
                                  onChange={handleChange}
                                  type="text"
                                  className="form-control"
                                  id="mobile"
                                  placeholder="mobile"
                                  required
                                />
                                <label htmlFor="mobile" className="form-label">
                                  Mobile
                                </label>
                              </div>
                            </div>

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
                            <div className="col-12">
                              <p className="m-0 text-secondary text-center">
                                Don't have an account?{" "}
                                <a
                                  href="#!"
                                  className="link-primary text-decoration-none"
                                >
                                  Sign up
                                </a>
                              </p>
                            </div>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Data in Table */}
          <div className="col-lg-7 mt-5">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">FirstName</th>
                  <th scope="col">LastName</th>
                  <th scope="col">Email</th>
                  <th scope="col">Mobile</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {newData.map((student, i) => {
                  return (
                    <tr>
                      <th scope="row">{i + 1}</th>
                      <td>{student.name}</td>
                      <td>{student.surname}</td>
                      <td>{student.email}</td>
                      <td>{student.mobile}</td>
                      <td>
                        <button
                          onClick={() => handleUpdate(student.id)}
                          className="btn btn-primary m-1"
                        >
                          <i className="fa-solid fa-pencil"></i>
                        </button>
                        <button
                          onClick={() => handleDelete(student.id)}
                          className="btn btn-danger"
                        >
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
