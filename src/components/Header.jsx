import "../main.css";
import Search from "./Search";
import Menus from "./menu/Menus";
import logo from "../assets/images/Logo.png";
import { ReactComponent as BurgerIcon } from "../assets/icons/burger-menu.svg";

const Header = ({ setMobileMenuOpen, searchValue, setSearchValue }) => {
    return (
        <header className="header">
            <div className="first_section container">
                <div className="mobilemenu_toggle">
                    <button
                        className="mobilemenu_btn"
                        onClick={() => setMobileMenuOpen(prev => !prev)}
                    >
                        <BurgerIcon />
                    </button>
                </div>
                <div className="logo_container">
                    <img src={logo} alt="logo"/>
                </div>
                <Search searchValue={searchValue} setSearchValue={setSearchValue} />
            </div>
            <div className="second_section">
                <Menus />
            </div>
        </header>
    )
}

export default Header;