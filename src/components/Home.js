import React, { useEffect, useState } from "react";
import { getAuthanticate } from "./../constants/constant";
import { NavLink, useNavigate } from "react-router-dom";

import home_icon_main from "../Assets/images/Icon-home-main.png"

const Home = () => {
  const [userInfo, setUserInfo] = useState("");
  const navigate = useNavigate();

  const getAuthanticate = () => {
    const login = localStorage.getItem("isLoginedIn");
    if (!login) {
      navigate("/login");
    } else {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      setUserInfo(userInfo);
      navigate("/");
    }
  };

  useEffect(() => {
    getAuthanticate();
  }, []);

  return (
    <div className="home-bg">
      <div className="jumbotron hero mb-4">
        <div className="container d-flex justify-content-between align-items-center w-75">
          <div>
            <h1 className="display-5 fw-bold hero-title reveal">Hello, {userInfo.username}!</h1>
            <p className="lead hero-subtitle reveal delay-1">
              Welcome to our all-in-one everyday utility app. After logging in,
              you can track your daily spending, check the weather of any city,
              and discover new colors with a fun hex color generator. It’s a
              simple and easy-to-use tool designed to make your day a little more
              organized and enjoyable.
            </p>
          </div>
          <div className="d-flex align-items-center">
            <img
              src={home_icon_main}
              alt="profile"
              className="rounded-circle"
              height={'250px'}
              width={'250px'}
            />
          </div>
        </div>
      </div>
      <div className="container py-3">
        <div className="row row-cols-1 row-cols-md-3 g-4">
          <div className="col">
            <div className="card feature-card shadow-sm h-100 reveal delay-1 p-4">
              <div className="card-body">
                <h5 className="card-title mb-2 text-primary">Expense Tracker</h5>
                <p className="card-text text-muted mb-3">
                  Keep a quick record of your daily spending and stay aware of where
                  your money goes. It helps you manage your day-to-day expenses with
                  ease.{" "}
                </p>
                <NavLink className="btn feature-link" to="/expenses">
                  View details »
                </NavLink>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card feature-card shadow-sm h-100 reveal delay-2 p-4">
              <div className="card-body">
                <h5 className="card-title mb-2 text-primary">Weather Report</h5>
                <p className="card-text text-muted mb-3">
                  Check the weather of any city instantly. Just enter the place and
                  get the current conditions so you can plan your day better.{" "}
                </p>
                <NavLink className="btn feature-link" to="/weather">
                  View details »
                </NavLink>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card feature-card feature-card--violet shadow-sm h-100 reveal delay-3 p-4">
              <div className="card-body">
                <div className="d-flex align-items-center mb-2">
                  <h5 className="card-title mb-0 text-primary">Hexa Color Generater</h5>
                </div>
                <p className="card-text text-muted mb-3">
                  Discover a new color with every click. Use it for fun,
                  inspiration, or whenever you need a fresh color idea.{" "}
                </p>
                <NavLink className="btn feature-link feature-link--violet" to="/hexa">
                  Try generator »
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <footer className="container">
        <p>© Company 2023</p>
      </footer> */}
    </div>
  );
};

export default Home;
