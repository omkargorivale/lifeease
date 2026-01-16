
import { Routes, Route } from "react-router-dom"
import Home from "./components/Home"
import Header from "./components/Header"
import Weather from "./components/weather/weather";
import Expense from "./components/Expense/Expense";
import Login from "./components/login/Login";
import Register from "./components/login/Register";
import { useState, useEffect } from "react";
import Hexa from "./components/hexaGenrator/Hexa";
function App() {

  const [isLogIn, setLogin] = useState(false)

  const authanticateUser = () => {
    const isLoginUser = localStorage.getItem('isLoginedIn')
    console.log('loginuser', isLoginUser)
    if (isLoginUser) {
      setLogin(true)
    } else {
      setLogin(false)
    }
  }

  useEffect(() => {
    authanticateUser()
  })

  const setUserLogin = (val) => {
    setLogin(val)
  }

  return (
    <>

      {isLogIn && <Header setUserLogin={setUserLogin} />}
      <Routes>
        <Route exact="true" path="/" element={<Home />} >
        {/* <Route  path="detail" element={<Detail />} /> */}
        </Route>
        <Route exact="true" path="/weather" element={<Weather />} />
        <Route exact="true" path="/expenses" element={<Expense />} />
        <Route exact="true" path="/login" element={<Login setUserLogin={setUserLogin} />} />
        <Route exact="true" path="/register" element={<Register />} />
        <Route exact="true" path="/hexa" element={<Hexa />} />
        <Route errorElement="/error" ></Route>
      </Routes>
      {/* {isLogIn && <Footer />} */}
      {/* <div>
    <Header onclick={btnclick} />
    <Weather />
    </div> */}
    </>
  );
}

export default App;
