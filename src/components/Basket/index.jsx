import React, { useState } from "react";
import { useContext } from "react";
import { BooksShopContext } from "../../context";
import { FaTrashCan } from "react-icons/fa6";
import axios from "axios";
import loadingImg from "../../assets/images/loading.svg";
import chekImg from "../../assets/images/smiles.png";

const Basket = () => {
  const { basket, setBasket } = useContext(BooksShopContext);
  const [books, setBooks] = useState([]);
  const [userName, setUserName] = useState("");
  const [userPhoneNumber, setUserPhoneNumber] = useState("");
  const [userAddress, setUserAddress] = useState("");
  const [bookModal, setBookModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  function incrementQuantity(productId) {
    let changeQuantity = basket.map((el) => {
      return el._id === productId ? { ...el, quantity: el.quantity + 1 } : el;
    });
    localStorage.setItem("basket", JSON.stringify(changeQuantity));
    setBasket(changeQuantity);
  }

  function decrementQuantity(productId) {
    let changeQuantity = basket.map((el) => {
      return el._id === productId
        ? { ...el, quantity: el.quantity >= 1 ? el.quantity - 1 : el.quantity }
        : el;
    });
    localStorage.setItem("basket", JSON.stringify(changeQuantity));
    setBasket(changeQuantity);
  }

  function deleteToBasket(productId) {
    let basketFilter = basket.filter((el) => {
      return el._id !== productId;
    });
    localStorage.setItem("basket", JSON.stringify(basketFilter));
    setBasket(basketFilter);
  }

  function sendMessage() {
    if (
      userName.trim() === "" ||
      userPhoneNumber.trim() === "" ||
      userAddress.trim() === ""
    ) {
      alert("уважаемый покупатель заполните пустые поля");
    } else {
      let my_id = "-1002569041321";
      let token = `7843031067:AAElKZlPvX35hNinMxwUE9SLd5TRueHid1Q`;
      let api_key = `https://api.telegram.org/bot${token}/sendMessage`;

      let newUser = {
        chat_id: my_id,
        parse_mode: "html",
        text: `заказ:
    Имя: ${userName}
    Номер: ${userPhoneNumber}
    Адрес: ${userAddress}
    `,
      };

      setUserAddress("");
      setUserName("");
      setUserPhoneNumber("");
      setLoading(true);

      setTimeout(() => {
        setDone(true);
        axios.post(api_key, newUser);
        setTimeout(() => {
          setBookModal(false);
          setLoading(false);
          setDone(false);
          localStorage.removeItem("basket");
          setBooks([]);
        }, 1000);
      }, 2000);
    }
  }

  return (
    <section id="basket">
      <div className="container">
        <div className="basket">
          <div className="basket--card">
            <h1>basket</h1>
            {basket.map((el) => (
              <div key={el._id} className="basket--card__block">
                <img src={el?.img} alt="img" />
                <div className="basket--card__block--link">
                  <h1>{el?.title}</h1>
                  <h2>{el?.price}$</h2>
                  <div className="basket--card__block--link__price">
                    <button onClick={() => decrementQuantity(el._id)}>-</button>
                    <h3>{el?.quantity}</h3>
                    <button onClick={() => incrementQuantity(el._id)}>+</button>
                  </div>

                  <div className="basket--card__block--link__delete">
                    <h4>Удалить</h4>
                    <button onClick={() => deleteToBasket(el._id)}>
                      <FaTrashCan />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {books ? (
            <div className="basket--topp">
              <h1>Telegram send message:</h1>
              <input
                type="text"
                placeholder="User Name"
                onChange={(e) => setUserName(e.target.value)}
              />
              <input
                type="text"
                placeholder="User Phone Number"
                onChange={(e) => setUserPhoneNumber(e.target.value)}
              />
              <input
                type="text"
                placeholder="User Address"
                onChange={(e) => setUserAddress(e.target.value)}
              />
              <button
                onClick={() => {
                  if (
                    userName.trim() === "" ||
                    userPhoneNumber.trim() === "" ||
                    userAddress.trim() === ""
                  ) {
                    alert("Error 404!");
                  } else {
                    setBookModal(true);
                  }
                }}
              >
                Send
              </button>
            </div>
          ) : null}

          {bookModal ? (
            <div className="basket--modal">
              {!loading ? (
                <>
                  <h1>Имя: {userName}</h1>
                  <h1>Номер: {userPhoneNumber}</h1>
                  <h1>Адрес: {userAddress}</h1>
                  <button
                    onClick={() => {
                      sendMessage();
                    }}
                  >
                    Подвердить
                  </button>
                </>
              ) : (
                <img src={!done ? loadingImg : chekImg} alt="img" width={120} />
              )}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default Basket;
