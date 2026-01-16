import Menus from "../menu/Menus";
import { useRef, useEffect } from "react";
import logo from "../../assets/images/Logo.png";
import { ReactComponent as CloseIcon } from "../../assets/icons/close.svg";

const MobileMenu = ({ mobileMenuOpen, setMobileMenuOpen }) => {
    const mobileMenuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
                setMobileMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [])

    return (
        <>
            <div ref={mobileMenuRef} className={`mobilemenu ${mobileMenuOpen ? "menu_opened" : ""}`}>
                <div className="mobilemenu_header container">
                    <div className="logo_container">
                        <img src={logo} alt="logo"/>
                    </div>
                    <button
                        className="close_btn"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        <CloseIcon/>
                    </button>
                </div>
                <div className="mobilemenu_content">
                    <Menus />
                </div>
            </div>
            <div className={`backdrop ${mobileMenuOpen ? "show_backdrop" : ""}`}/>
        </>
    )
}

export default MobileMenu;