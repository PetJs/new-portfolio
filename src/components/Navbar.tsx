import { NavLink } from "react-router-dom";

const Navbar = () => {
    return (
        <div className="flex justify-between items-center p-4 relative corner-borders bg-bgPrimary text-textPrimary ">
            <span className=""></span>
            {/* <div>
                <h1>Hi</h1>
            </div> */}
            <div className="flex gap-4 w-1/2 justify-end ">
                <NavLink 
                    to="/"
                    className={({isActive}) => isActive ? "text-blue-500 font-bold" : ""}
                >
                    Home
                </NavLink >
                <NavLink 
                    to="/projects"
                    className={({isActive}) => isActive ? "text-blue-500 font-bold" : ""}
                >
                    Projects
                </NavLink >
                <NavLink 
                    to="/about"
                    className={({isActive}) => isActive ? "text-blue-500 font-bold" : ""}
                >
                    About
                </NavLink >
                <NavLink 
                    to="/contact"
                    className={({isActive}) => isActive ? "text-blue-500 font-bold" : ""}
                >
                    Contact Me
                </NavLink >
            </div>
        </div>
    )
}

export default Navbar;