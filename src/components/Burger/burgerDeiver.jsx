import { Drawer } from "antd";
import "./burgerDriver.css"

const BurgerDriver = ({ open, close }) => {
    return (
        <Drawer
            title="+2349067322844"
            placement={"left"}
            onClose={close}
            open={open}
        >
            <div className="menu_burger">
                <nav>
                    <a href="#">About</a>
                    <a href="#">Blog&News</a>
                    <a href="#">Contact</a>
                </nav>
            </div>
        </Drawer>
    )
}

export default BurgerDriver;