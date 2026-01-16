import { useState, useContext } from "react";
import { MobileContext } from "../../context/MobileContext";
import { ReactComponent as ArrowDownIcon } from "../../assets/icons/arrow-down.svg";

const MenuItem = ({ menu: { name, children } }) => {
    const [open, setOpen] = useState(false);
    const isMobile = useContext(MobileContext);

    return (
        <div className="menu_item" onClick={(e) => {
            e.stopPropagation();
            isMobile && setOpen(prev => !prev);
        }}>
            <div className="menu">
                <a className={`menu_item_link ${open ? "opened_link" : ""}`}>
                    {name}
                    <ArrowDownIcon/>
                </a>
                {!!children?.length && (
                    <div className={`submenu ${open ? "open_submenu" : ""}`}>
                        {children.map(submenu => (
                            <MenuItem key={submenu.id} menu={submenu}/>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
};

export default MenuItem;