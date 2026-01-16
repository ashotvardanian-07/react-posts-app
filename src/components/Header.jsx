import "../main.css";
import Search from "./Search";
import { useRef, useEffect } from "react";
import Menus from "./menu/Menus";
import logo from "../assets/images/Logo.png";
import { ReactComponent as BurgerIcon } from "../assets/icons/burger-menu.svg";

const Header = ({ setMobileMenuOpen, searchValue, setSearchValue }) => {
    const menusRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY >= 200) {
                menusRef.current.classList.add("hide_section");
            } else {
                menusRef.current.classList.remove("hide_section");
            }
        }

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);

    }, []);

    return (
        <>
            <div className="header_first_section container">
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
            <div ref={menusRef} className="header_second_section">
                <Menus />
            </div>
        </>
    )
}

export default Header;