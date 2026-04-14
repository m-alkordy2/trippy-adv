import type { ReactNode } from "react";

export interface NavItem {
    icon ?: ReactNode;
    content : string ;
    path : string;
}

export interface NavBarProps {
    logo : string;
    items : Array<NavItem>;
    btn : NavItem
}

export interface HeroProps {
    backGround : string;
    title : string;
    description ?: string;
    btn ?: string
}