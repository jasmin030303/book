import { Link, Route, Routes } from "react-router-dom";
import "./App.scss";
import Basket from "./components/Basket";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import People from "./components/People";
import Search from "./components/Search";
import BookDetails from "./components/BookDetails";
import BookBasket from "./components/BookBasket";
import CategoryBook from "./components/CategoryBook";

function App() {
  let routers = [
    {
      id: 1,
      Link: "/",
      element: <Hero />,
    },
    {
      id: 2,
      Link: "/basket",
      element: <Basket />,
    },
    {
      id: 3,
      Link: "/bookDetails/:bookId",
      element: <BookDetails />,
    },
    {
      id: 4,
      Link: "/people",
      element: <People />,
    },
    {
      id: 5,
      Link: "/bookBasket",
      element: <BookBasket />,
    },
    {
      id: 6,
      Link: "/search",
      element: <Search />,
    },
    {
      id: 7,
      Link: "/categoryBook",
      element: <CategoryBook />,
    },
  ];
  return (
    <div className="app">
      <Header />
      <Routes>
        {routers.map((el) => (
          <Route path={el.Link} element={el.element} key={el.id} />
        ))}
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
