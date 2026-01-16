import "../main.css";
import Search from "./Search";
import MenuItem from "./MenuItem";
import { menus } from "../data/menus";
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
                <div className="menus container">
                    {menus.map(menu => (
                        <MenuItem
                            key={menu.id}
                            menu={menu}
                        />
                    ))}
                    <button className="buy_now">Buy Now</button>
                </div>
            </div>
        </header>
    )
}

export default Header;