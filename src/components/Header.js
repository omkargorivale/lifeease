import logo from "../Assets/images/logo192.png";
import { NavLink, useNavigate } from "react-router-dom";
import Nav from "../components/Nav";
import Modal from "../components/Modal";
const Header = ({ setUserLogin }) => {
  const navigate = useNavigate();

  const imgStyle = {
    height: "30px",
    width: "30px",
    "--logo-w": "30px",
  };

  const LogoutHandler = () => {
    console.log("logout");
    localStorage.removeItem("isLoginedIn");
    navigate("/login");
    setUserLogin(false);
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light sticky-top bg-white border-bottom shadow-sm p-2">
        <div className="container-fluid align-items-center">
          <div className="ps-2">
            <NavLink to="/" className="navbar-brand d-flex align-items-center gap-2 fw-bold text-decoration-none text-reset">
              {/* <img src={logo} className="me-1 rounded" style={imgStyle} alt="LifeEase logo" /> */}
              <span className="d-none d-sm-inline">LifeEase</span>
              <small className="text-muted d-none d-lg-inline fw-normal">All-in-one daily tools</small>
            </NavLink>
          </div>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#primaryNav"
            aria-controls="primaryNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <Nav />
          <div className="pe-2 ms-lg-3">
            <button
              type="button"
              data-bs-toggle="modal"
              data-bs-target="#exampleModal"
              className="btn btn-logout"
              aria-label="Open logout confirmation"
            >
              LOGOUT
            </button>
          </div>
        </div>
      </nav>
      <Modal onClick={LogoutHandler} />
    </>
  );
};

export default Header;
