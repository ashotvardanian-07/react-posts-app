import { ReactComponent as ArrowDownIcon } from "../../assets/icons/arrow-down.svg";

const MenuItem = ({ menu: { name, children } }) => (
    <div className="menu_item">
        <div className="menu">
            <a>{name}</a>
            <ArrowDownIcon />
            {!!children?.length && (
                <div className="submenu">
                    {children.map(submenu => (
                        <MenuItem key={submenu.id} menu={submenu} />
                    ))}
                </div>
            )}
        </div>
    </div>
)

export default MenuItem;