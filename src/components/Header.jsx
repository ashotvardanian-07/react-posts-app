import "../main.css";
import Search from "./Search";
import Menus from "./menu/Menus";
import logo from "../assets/images/Logo.png";

const Header = () => {
    return (
        <header className="header">
            <div className="first_section container">
                <div className="empty"/>
                <div className="logo_container">
                    <img src={logo} alt="logo"/>
                </div>
                <Search/>
            </div>
            <div className="second_section">
                <Menus/>
            </div>
        </header>
    )
}

export default Header;