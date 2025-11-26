import React, { useContext, useEffect, useState } from "react";
import { BooksShopContext } from "../../context";
import { useParams } from "react-router-dom";
import DetailsBook from "../DetailsBook";

const BookDetails = ({ el }) => {
  const { product, setProduct, setBookBasket } = useContext(BooksShopContext);
  const { bookId } = useParams();
  const [dtl, setDetail] = useState({});

  function getDetail() {
    let res = product.find((el) => el._id === Number(bookId));
    console.log(res, "detail");
    setDetail(res);
  }

  async function incrementQuantity(item) {
    let changeQuantity = product.map((el) => {
      return el._id === item._id ? { ...el, quantity: el.quantity + 1 } : el;
    });
    setProduct(changeQuantity);
  }

  function decrementQuantity(item) {
    let changeQuantity = product.map((el) => {
      return el._id === item._id
        ? { ...el, quantity: el.quantity >= 1 ? el.quantity - 1 : el.quantity }
        : el;
    });
    setProduct(changeQuantity);
  }

  function addToBasket(item) {
    let res = JSON.parse(localStorage.getItem("basket")) || [];
    let result = [...res, item];
    localStorage.setItem("basket", JSON.stringify(result));
    setBookBasket(result);
  }

  useEffect(() => {
    getDetail();
  }, [product]);
  return (
    <>
      <section id="bookDetails">
        <div className="container">
          <h1>BookDetails</h1>
          <div className="bookDetails">
            <img src={dtl?.img} alt="img" />
            <div className="bookDetails--bloc">
              <h3>{dtl?.title}</h3>
              <h2>{dtl?.price}сом</h2>
              <h4>Жанры: {dtl?.category}</h4>

              <div className="bookDetails--bloc__card">
                <button
                  className="bookDetails--bloc__card--icon"
                  onClick={() => decrementQuantity(dtl)}
                >
                  -
                </button>
                <h3>{dtl?.quantity}</h3>
                <button
                  className="bookDetails--bloc__card--icon"
                  onClick={() => incrementQuantity(dtl)}
                >
                  +
                </button>
              </div>

              <div className="bookDetails--bloc__text">
                <h2>Описания</h2>
                <h5>{dtl?.description}</h5>
              </div>
              <button
                className="bookDetails--bloc__btn"
                onClick={() => addToBasket(el)}
              >
                Добавить в корзину
              </button>

              <button className="bookDetails--bloc__btn">Купить сейчас</button>
            </div>
          </div>
          <div className="bookDetails--nav">
            <h1>Возможно, вам понравится</h1>
            <DetailsBook category={dtl.category} />
          </div>
        </div>
      </section>
    </>
  );
};

export default BookDetails;
