import Footer from "./components/layout/Footer/Footer";
import Header from "./components/layout/Header/Header";
import MainPage from "./components/pages/MainPage/Market/MainPage";
import Market from "./components/pages/Market/Market";

const App = () => {
  return (
    <div className="APP">
      <Header />
      <MainPage />
      <Market/>
      <Footer />
    </div>
  );
};

export default App;
