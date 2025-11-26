import React, { useEffect, useState } from "react";
import { HiArrowLongDown } from "react-icons/hi2";
import axios from "axios";
import BookCard from "../BookCard";

const Block = () => {
  const [todo, setTodo] = useState([]);
  const [bookSort, setBookSort] = useState("");

  const getBooks = async () => {
    let res = await axios(
      `https://api-crud.elcho.dev/api/v1/a9f53-71966-b50f1/books`
    );
    let { data } = res.data;
    setTodo(data);
    console.log(data);
  };

  function changeBooks(selectVlaue) {
    setBookSort(selectVlaue);
    if (selectVlaue === "expensive") {
      todo.sort((a, b) => b.price - a.price);
    } else if (selectVlaue === "cheap") {
      todo.sort((a, b) => a.price - b.price);
    } else if (selectVlaue === "a-z") {
      todo.sort((a, b) => a.title.localeCompare(b.title));
    } else if (selectVlaue === "z-a") {
      todo.sort((a, b) => b.title.localeCompare(a.title));
    }
  }

  useEffect(() => {
    getBooks();
  }, []);
  return (
    <section id="block">
      <div className="container">
        <div className="content">
          <div className="face">
            <h1>Возможно, Вам понравится</h1>
            <select onChange={(e) => changeBooks(e.target.value)}>
              <option value="">Сортировка</option>
              <option value="expensive">Expensive</option>
              <option value="cheap">Cheap</option>
              <option value="a-z">A-Z</option>
              <option value="z-a">Z-A</option>
            </select>
          </div>
          <div className="block">
            {todo?.map((el) => (
              <BookCard el={el} />
            ))}
          </div>

          <button className="content--click">
            <h4>Показать ещё</h4>
            <span>
              <HiArrowLongDown />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Block;
