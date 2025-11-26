import React from "react";
import { HiArrowLongLeft } from "react-icons/hi2";
import { HiArrowLongRight } from "react-icons/hi2";
import Card from "../Card";
import Block from "../Block";

const Hero = () => {
  return (
    <>
      <div id="hero">
        <img
          src={`https://reply.io/wp-content/uploads/books.upd_-1080x567.jpg`}
          alt="img"
        />
        <div className="container">
          <div className="hero">
            <h2>
              <HiArrowLongLeft />
            </h2>
            <h3>
              <HiArrowLongRight />
            </h3>
            <div className="hero--kittchen">
              <p></p>
              <p></p>
              <p></p>
              <p></p>
              <p></p>
              <p></p>
              <p></p>
            </div>
          </div>
          <Card />
        </div>
      </div>
      <Block />
    </>
  );
};

export default Hero;
