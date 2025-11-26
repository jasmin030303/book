import React, { useContext } from "react";
import { SlBasketLoaded } from "react-icons/sl";
import { Link } from "react-router-dom";
import { BooksShopContext } from "../../context";

const BookCard = ({ el }) => {
  const { setBasket } = useContext(BooksShopContext);

  function addToBasket(item) {
    let res = JSON.parse(localStorage.getItem("basket")) || [];
    let result = [...res, item];
    localStorage.setItem("basket", JSON.stringify(result));
    setBasket(result);
  }

  return (
    <div className="bookCard">
      <Link to={`/bookDetails/${el._id}`}>
        <img src={el?.img} alt="img" />
      </Link>
      <div className="bookCard--icon">
        <h3>{el?.price}сом</h3>
        <a onClick={() => addToBasket(el)}>
          <SlBasketLoaded />
        </a>
      </div>
      <div className="bookCard--name">
        <h4>{el?.title}</h4>
      </div>
    </div>
  );
};

export default BookCard;
