import React, { useState , useEffect } from "react";
import Header from "../elements/header/Header";
import Footer from "../elements/footer/Footer";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import Lenis from "lenis";
import ReactLenis, { useLenis } from "lenis/react";

export default function Root(){

    const navigate = useNavigate();

    const lenis = useLenis((lenis) => {

    });

    // const lenis = new Lenis({
    //     autoRaf: true,
    // });

    // lenis.on('scroll', (e) => {
    //     // console.log(e);
    // });

    return (
        <>
            <ReactLenis root/>
            <Header />
            <Outlet />
            <Footer />
        </>
    );
}
