import MenuItem from "./MenuItem";
import { menus } from "../../data/menus";

const Menus = () => (
    <div className="menus container">
        {menus.map(menu => (
            <MenuItem
                key={menu.id}
                menu={menu}
            />
        ))}
        <button className="buy_now">Buy Now</button>
    </div>
)

export default Menus;