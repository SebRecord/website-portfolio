import React from "react";
import styles from './Header.module.css'
import { NavLink } from "react-router-dom";

export default function Header(){
    return (
        <header>
            <nav>
                <ul>
                    <li><NavLink to={'/home'}>Home</NavLink></li>
                    <li><NavLink to={'/cv'}>CV</NavLink></li>
                    <li><NavLink to={'/gallery'}>Gallery</NavLink></li>
                    <li><NavLink to={'/contact'}>Contact</NavLink></li>
                </ul>
            </nav>
        </header>
    )
}