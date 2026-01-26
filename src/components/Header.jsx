// import { Link } from "react-router-dom";
import { Link } from "react-router-dom";
import "./header.css";

export default function Header() {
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
          </ul>

          {/* this is a second type of header */}
          {/* <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li>
              {" "}
              <Link to={"/wallDecor"} className="nav-item text-decoration-none">
                <p className="nav-link">Wall decor</p>
              </Link>
            </li>
            <li>
              <Link to="/Lighting" className="nav-item text-decoration-none">
                <p className="nav-link">Lighting</p>
              </Link>
            </li>
            <li>
              <Link to={"/Kitchen"} className="nav-item text-decoration-none">
                <p className="nav-link">Kitchen</p>
              </Link>
            </li>

            <li>
              <Link
                to={"/allProducts"}
                className="nav-item text-decoration-none"
              >
                <p className="nav-link">All products</p>
              </Link>
            </li>

            <li>
              <Link
                to={"/adminPanel"}
                className="nav-item text-decoration-none"
              >
                <p className="nav-link">Admin panel</p>
              </Link>
            </li>
          </ul> */}
        </header>
      </div>
    </>
  );
}

// export default function Header() {
//   return (
//     <div className="container-fluid">
//       <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top">
//         <Link className="navbar-brand" to="/home">
//           <img style={{ width: "100px" }} src="./src/assets/logo.png" alt="" />
//         </Link>

//         <ul className="navbar-nav ms-auto align-items-center">
//           {/* <li className="nav-item">
//             <Link className="nav-link" to="/home">
//               Home
//             </Link>
//           </li> */}

//           <li className="nav-item">
//             <Link className="nav-link" to="/wallDecor">
//               Wall Décor
//             </Link>
//           </li>

//           <li className="nav-item">
//             <Link className="nav-link" to="/lighting">
//               Lighting
//             </Link>
//           </li>

//           <li className="nav-item">
//             <Link className="nav-link" to="/kitchen">
//               Kitchen
//             </Link>
//           </li>
//           {/* <li className="nav-item">
//             <Link className="nav-link" to="/addProduct">
//               addProduct
//             </Link>
//           </li> */}
//           <li className="nav-item icons">
//             <i className="bi bi-search"></i>
//             <i className="bi bi-heart"></i>
//             <i className="bi bi-cart"></i>
//           </li>

//           <li className="nav-item ms-3">
//             <button className="btn shop-btn">Shop Now</button>
//           </li>
//         </ul>
//       </nav>
//     </div>
//   );
// }
