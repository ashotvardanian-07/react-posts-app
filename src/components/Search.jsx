import { useState } from "react";
import { ReactComponent as CloseIcon } from "../assets/icons/close.svg";
import { ReactComponent as SearchIcon } from "../assets/icons/search.svg";

const Search = () => {
    const [searchOpen, setSearchOpen] = useState(false);

    return (
        <div className="search_container">
            <input className={`search_input ${searchOpen ? "opened" : ""}`} type="text" placeholder="Search..."/>
            <button
                className="search_toggle"
                onClick={() => setSearchOpen(prev => !prev)}
            >
                {!searchOpen ? <SearchIcon /> : <CloseIcon />}
            </button>
        </div>
    )
}

export default Search;