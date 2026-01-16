import Header from "./Header";
import { useState, useEffect } from "react";
import MobileMenu from "./mobilemenu/MobileMenu";
import { MobileContext } from "../context/MobileContext";
import Posts from "./Posts/Posts";

const MainLayout = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 991);
    const [searchValue, setSearchValue] = useState("");

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 991);

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <MobileContext.Provider value={isMobile}>
            <Header
                setMobileMenuOpen={setMobileMenuOpen}
                searchValue={searchValue}
                setSearchValue={setSearchValue}
            />
            <MobileMenu
                mobileMenuOpen={mobileMenuOpen}
                setMobileMenuOpen={setMobileMenuOpen}
            />
            <Posts searchValue={searchValue} />
        </MobileContext.Provider>
    )
}

export default MainLayout;