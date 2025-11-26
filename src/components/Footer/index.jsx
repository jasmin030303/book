import React from "react";
import { FaInstagramSquare } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";
import { FaSquareWhatsapp } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";

const Footer = () => {
  return (
    <footer id="footer">
      <div className="container">
        <div className="footer">
          <div className="footer--block">
            <h1>BOOKShop</h1>
          </div>
          <div className="footer--black">
            <a>Способ оплаты</a>
            <a>Условия доставки</a>
            <a>Правила покупки</a>
          </div>
          <div className="footer--black">
            <a href="#">FAQ</a>
            <a href="#">О нас</a>
          </div>
          <div className="footer--black">
            <h2>Связаться с нами:</h2>
            <a href="#">+996 222 533 735</a>
            <a href="#">+996 222 533 735</a>
            <a href="#">+996 222 533 735</a>
            <div className="footer--black__icon">
              <a href="#">
                <FaInstagramSquare />
              </a>
              <a href="#">
                <FaTelegram />
              </a>
              <a href="#">
                <FaSquareWhatsapp />{" "}
              </a>
              <a href="#">
                <FaFacebookSquare />{" "}
              </a>
            </div>
          </div>
          <div className="footer--black">
            <h2>Адрес</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Varius in
              dolor viverra feugiat neque, sed in. Mattis volutpat malesuada
              velit parturient aliquam, est. Mauris vitae velit laoreet faucibus
              nec amet velit.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
