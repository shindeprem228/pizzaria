import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Navbar() {
  const { user, logout } = useContext(UserContext);

  return (
    <>
      <nav
        className="navbar navbar-expand-lg navbar-dark"
        style={{ backgroundColor: "black" }}
      >
        <div className="container-fluid">
          <Link to="/" className="navbar-brand">
            <div className="row" style={{ width: "20rem" }}>
              <div className="col-md-6">
                <h1>Pizzeria</h1>
              </div>
              <div className="col-md-6">
                <img
                  style={{ height: "50px" }}
                  src="/images/PizzeriaLogo.png"
                  alt=""
                />
              </div>
            </div>
          </Link>
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/order">
                Order Pizza
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/build">
                Build Ur Pizza
              </Link>
            </li>
            {user && (
              <li className="nav-item">
                <Link className="nav-link" to="/myOrders">
                  My Orders
                </Link>
              </li>
            )}
          </ul>
          {user ? (
            <>
              <span className="text-light me-2">Hello, {user.name}</span>
            </>
          ) : (
            <>
              <span className="text-light me-3">Guest user</span>
            </>
          )}
          <Link to="/shoppingCart" className="me-2 btn btn-warning text-white">
            <i className="fa-solid fa-cart-shopping"></i> Shopping Cart
          </Link>
          {user ? (
            <>
              <button className="btn btn-outline-danger me-2" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline-light me-2" to="/login">
                Login
              </Link>
            </>
          )}
        </div>
      </nav>
    </>
  );
}

export default Navbar;
