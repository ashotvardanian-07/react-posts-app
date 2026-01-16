import { useState } from "react";
import { ReactComponent as CloseIcon } from "../assets/icons/close.svg";
import { ReactComponent as SearchIcon } from "../assets/icons/search.svg";

const Search = ({ searchValue, setSearchValue }) => {
    const [searchOpen, setSearchOpen] = useState(false);

    return (
        <div className="search_container">
            <input
                type="text"
                className={`search_input ${searchOpen ? "opened" : ""}`}
                placeholder="Search..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
            />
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