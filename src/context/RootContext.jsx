import React, { useEffect, useState } from "react";
import { BooksShopContext } from ".";
import axios from "axios";

const RootContext = ({ children }) => {
  const [product, setProduct] = useState([]);
  const [basket, setBasket] = useState([]);
  const [details, setDetails] = useState({});
  const [bookBasket, setBookBasket] = useState([]);

  async function getProduct() {
    let res = await axios(
      "https://api-crud.elcho.dev/api/v1/a9f53-71966-b50f1/books"
    );
    let { data } = res.data;
    setProduct(data);
  }

  function getToBasket() {
    let res = JSON.parse(localStorage.getItem("basket")) || [];
    setBasket(res);
  }

  
  function getToBookBasket() {
    let res = JSON.parse(localStorage.getItem("basket")) || [];
    setBookBasket(res);
  }

  useEffect(() => {
    getToBasket();
    getProduct();
    getToBookBasket()
  }, []);

  return (
    <BooksShopContext.Provider
      value={{
        product,
        basket,
        details,
        bookBasket,
        setBookBasket,
        setDetails,
        setBasket,
        setProduct,
      }}
    >
      {children}
    </BooksShopContext.Provider>
  );
};

export default RootContext;
