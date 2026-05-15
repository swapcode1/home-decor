// import { Link } from "react-router-dom";
import { Link } from "react-router-dom";
import "./header.css";
import { useSelector } from "react-redux";

export default function Header() {
  let cart = useSelector((state) => state.cart.products);

  return (
    <>
      <div className="container-fluid">
        <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-2">
          <div className="col-md-3 mb-2 mb-md-0">
            <Link to={"/"}>
              <a className="navbar-brand">
                <img
                  style={{ width: "120px" }}
                  src="logo.png"
                  alt="ifjvoijsfvjisa"
                />
              </a>
            </Link>
          </div>
          <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
            <li>
              <Link to="/" className="nav-item">
                <p className="nav-link text-decoration-none">Home</p>
              </Link>
            </li>
            <li>
              <Link to="/walldecor" className="nav-item text-decoration-none">
                <p className="nav-link">Wall Decor</p>
              </Link>
            </li>
            <li>
              <Link to="/Lighting" className="nav-item text-decoration-none">
                <p className="nav-link">Lighting</p>
              </Link>
            </li>
            <li>
              <Link to={"/kitchen"} className="nav-item text-decoration-none">
                <p className="nav-link text-decoration-none">Kitchen</p>
              </Link>
            </li>
            <li>
              <Link
                to={"/allProducts"}
                className="nav-item text-decoration-none"
              >
                <p className="nav-link ">All products</p>
              </Link>
            </li>
            <li>
              <Link
                to={"/adminlogin"}
                className="nav-item text-decoration-none"
              >
                <a className="nav-link">Admin-Login</a>
              </Link>
            </li>
            <li className="cart">
              <Link to="/cart">
                <button
                  type="button"
                  className="btn btn-light position-relative"
                >
                  <i class="bi bi-cart"></i>
                  {/* [{cart.length}] */}
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {cart.length}

                    {/* <span className="visually-hidden">unread messages</span> */}
                  </span>
                </button>
                {/* <i className="icon-shopping-cart"></i> */}
              </Link>
            </li>
          </ul>
        </header>
      </div>
      <div class="offer-bar">
        <div class="marquee-container">
          <h4 class="marquee-content">
            Play games and win exciting discounts upto 30% flat!!!!
          </h4>
        </div>
      </div>
    </>
  );
}
