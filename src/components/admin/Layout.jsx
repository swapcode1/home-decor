import { useNavigate, Link, Outlet } from "react-router-dom";

function Layout() {
  let navigate = useNavigate();
  function handleLogout() {
    localStorage.clear("isLoggedIn");

    navigate("/adminlogin");
  }
  return (
    <>
      <div className="">
        <div className="row">
          {/* sidebar */}
          <div className="col-lg-2  ">
            <nav
              id="sidebarMenu"
              class="collapse d-lg-block sidebar collapse bg-white"
            >
              <div class="position-sticky">
                <div class="list-group list-group-flush mx-2 mt-2">
                  <Link to={"/admin"}>
                    <a
                      class="list-group-item text-decoration-none py-2 ripple"
                      aria-current="true"
                    >
                      <span className="text-decoration-none">
                        Main dashboard
                      </span>
                    </a>
                  </Link>
                  <Link to={"/admin/addproduct"}>
                    <a class="list-group-item list-group-item-action py-2 ripple">
                      <span className="text-decoration-none">Add Product</span>
                    </a>
                  </Link>
                  <Link to={"/admin/products"}>
                    <a class="list-group-item list-group-item-action py-2 ripple">
                      <span className="text-decoration-none">Products</span>
                    </a>
                  </Link>

                  <button onClick={handleLogout} className="btn btn-danger">
                    LOGOUT
                  </button>
                </div>
              </div>
            </nav>
          </div>
          {/* data */}
          <div className="col-lg-9">
            <Outlet></Outlet>
          </div>
        </div>
      </div>
    </>
  );
}

export default Layout;
