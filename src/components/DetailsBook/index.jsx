import axios from "axios";
import React, { useEffect, useState } from "react";
import BookCard from "../BookCard";

const DetailsBook = ({ category }) => {
  console.log(category);

  const [data, setData] = useState([]);

  async function getDetailsBook() {
    let res = await axios(
      "https://api-crud.elcho.dev/api/v1/a9f53-71966-b50f1/books"
    );
    let { data } = res.data;
    setData(data.filter((el) => el.category === category));
  }
  console.log(data);

  useEffect(() => {
    getDetailsBook();
  }, [category]);

  return (
    <div className="detailsBook">
      {data?.map((el) => (
        <BookCard key={el._id} el={el} />
      ))}
    </div>
  );
};

export default DetailsBook;
