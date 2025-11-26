import React from "react";

const Card = () => {

  
  return (
    <section id="card">
      <div className="container">
        <div className="card">
          <h1>Категории</h1>
          <div className="card--block">
            <div className="card--block__link">
              <img
                src={`https://api.bookmate.ru/assets/books-covers/18/0c/TDWHpiS6-ipad.jpeg?image_hash=be0907364bac6ed64900ac729cd0258d`}
                alt="img"
                style={{ width: "400px", height: "300px" }}
              />
            </div>

            <div className="card--block__link">
              <img
                src={`https://api.bookmate.ru/assets/books-covers/df/7c/rN65jwOm-ipad.jpeg?image_hash=60402e94d9f863b041e32ce342f1d89d`}
                alt="img"
                style={{ width: "400px", height: "300px" }}
              />
            </div>

            <div className="card--block__link">
              <img
                src={`https://api.bookmate.ru/assets/books-covers/0c/c3/fjbsJtZj-ipad.jpeg?image_hash=2cf167e71e3cd9b1c4958fc560a827ee`}
                alt="img"
                style={{ width: "400px", height: "300px" }}
              />
            </div>

            <div className="card--block__link">
              <img
                src={`https://api.bookmate.ru/assets/books-covers/6d/e4/OQVmZS6W-ipad.jpeg?image_hash=273225fd776d9798d018a271f290208d`}
                alt="img"
                style={{ width: "400px", height: "300px" }}
              />
            </div>

            <div className="card--block__link">
              <img
                src={`https://api.bookmate.ru/assets/books-covers/45/18/lWdpqqMs-ipad.jpeg?image_hash=3438602767d3f320510b22068da09d64`}
                alt="img"
                style={{ width: "400px", height: "300px" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Card;
