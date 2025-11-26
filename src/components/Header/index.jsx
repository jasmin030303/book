import React, { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { SlBasket } from "react-icons/sl";
import { VscAccount } from "react-icons/vsc";
import { Navigate, NavLink, useLocation, useNavigate } from "react-router-dom";
import { FaRegEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";


const Header = () => {
  const nav = useNavigate();
  const [inputValue, setInputValue] = useState("");
  const [basketValue, setBasketValue] = useState("");
  const [modal, setModal] = useState(false);
  const [pass, setPass] = useState("");
  const location = useLocation();
  const [password, setPassword] = useState(false);
  console.log(location.pathname);

  return (
    <header id="header">
      <div className="container">
        <div className="header">
          <div className="header--teg">
            <NavLink to={"/"} style={{ color: "white", fontSize: "25px" }}>
              BOOKShop
            </NavLink>
            <div className="header--teg__search">
              <input
                type="text"
                placeholder="Search here"
                onChange={(e) => setInputValue(e.target.value)}
                className="header--teg__search--book"
              />
              <a
                className="header--teg__search--poisk"
                onClick={() => nav(`/search/${inputValue}`)}
              >
                <CiSearch />
              </a>
              <div className="header--teg__search--icons">
                <NavLink
                  to={"/basket"}
                  onClick={() => nav(`/basket${basketValue}`)}
                >
                  <SlBasket />
                </NavLink>
                <a href="#">Корзина</a>
              </div>

              {location.pathname !== "/people" && (
                <div
                  className="header--teg__search--klick"
                  onClick={() => setModal(!modal)}
                >
                  <NavLink to={"/people"}>
                    <VscAccount />
                  </NavLink>
                  <a href="#">Админ</a>
                </div>
              )}

              {modal && (
                <div className="header--teg__search--modal">
                  <div className="header--teg__search--modal__modBg">
                    <div className="header--teg__search--modal__modBg--input">
                      <input
                        type={!password ? 'password' : 'text'}
                        placeholder="You are pass"
                        onChange={(e) => setPass(e.target.value)}
                        className="header--teg__search--modal__modBg--input__pasword"
                      />
                      <a onClick={()=> setPassword(!password)}>
                        {
                          password ?  <FaEyeSlash /> : <FaRegEye />
                        }
                        
                      </a>
                    </div>
                    <button
                      onClick={() =>
                        pass === "15"
                          ? nav("/people", setModal(false))
                          : alert("ты тупой")
                      }
                    >
                      SIGN IN
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
