import "./Header.css";
import HeaderLeft from "./HeaderLeft";
import HeaderRight from "./HeaderRight";

const Header = () => {
  return (
    <header id="header">
      <div className="container">
        <div className="header">
          <HeaderLeft/>
          <HeaderRight/>
        </div>
      </div>
    </header>
  );
};

export default Header;
