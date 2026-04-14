import { Outlet } from "react-router-dom"
import NavBar from "../components/NavBar/NavBar"
import type { NavItem } from "../interfaces"
import { FaHouseUser, FaInfoCircle } from "react-icons/fa"
import { PiToolboxBold } from "react-icons/pi"
import { RiContactsBook3Fill } from "react-icons/ri"

const Root = () => {
    const navItems : Array<NavItem> = [
        {
            icon : <FaHouseUser /> , 
            content : "Home" ,
            path : "/"
        },
        {
            icon : <FaInfoCircle /> , 
            content : "about" ,
            path : "/about"
        },
        {
            icon : <PiToolboxBold /> , 
            content : "Services" ,
            path : "/services"
        },
        {
            icon : <RiContactsBook3Fill /> , 
            content : "Contact" ,
            path : "/contact"
        }

    ]
    return (
        <>
            <NavBar
                logo="Trippy"
                items={navItems}
                btn = {
                    {
                        path : "/signup",
                        content : "Sign Up"
                    }
                }
            />
            <Outlet /> 
        </>
    )
}

export default Root
