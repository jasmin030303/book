import React, { useContext, useEffect,} from "react";
import { BooksShopContext } from "../../context";

const BookBasket = () => {
  const { setBookBasket} = useContext(BooksShopContext);

  function getBook() {
    let res = JSON.parse(localStorage.getItem("book")) || [];
    setBookBasket(res);
  }

  useEffect(() => {
    getBook();
  }, []);
  return (
    <section id="bookBasket">
      <div className="container">
        <div className="bookBasket">
         
        </div>
      </div>
    </section>
  );
};

export default BookBasket;
