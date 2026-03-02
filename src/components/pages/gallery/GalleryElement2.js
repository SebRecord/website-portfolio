import React, { useEffect, useRef, useState } from "react";
import styles from './GalleryElement2.module.css';
import { useNavigate } from "react-router-dom";

export default function GalleryElement2({imgObject,tag}){

    const navigate = useNavigate();

    const handleNavigate = () => {
        navigate(`/gallery/${tag}?view=${true}&img=${imgObject.imgName}`)
    }

    const [loadedA,setLoadedA] = useState(false);
    const [loadedB,setLoadedB] = useState(false);

    const [portrait,setPortrait] = useState(true);

    const imageRef = useRef();

    useEffect(() => {
        var img = document.createElement('img');
        img.src = imgObject.px20;

        var poll = setInterval(function () {
            if (img.naturalWidth) {
                clearInterval(poll);
                // console.log(img.naturalWidth, img.naturalHeight);
                setPortrait(img.naturalWidth < img.naturalHeight);
            }
        }, 10);
        // const image = imageRef.current.getBoundingClientRect();
        // setPortrait(image.width < image.height);
    },[imageRef.current]);
    

    return (
       <div className={styles.wrapper} onClick={handleNavigate} style={{gridColumn: `${portrait? 'span 1' : 'span 2'}`}}>
            <div className={styles.imgWrapperDiv}>
                <img className={styles.blurred} style={{opacity: `${loadedA? 1 : 0}`, zIndex: 1}} src={imgObject.px20} onLoad={() => setLoadedA(true)}/>
                <img ref={imageRef} style={{opacity: `${loadedB? 1 : 0}`, zIndex: 2, transition: `${loadedB? '0.5s' : '1s'}`}} src={imgObject.px1000} onLoad={() => setLoadedB(true)} loading={"lazy"}/>
                {/* <div className={styles.circleContainer}>
                    <button type="button" className={styles.circleButton}></button>
                </div> */}
            </div>
        </div>
    )
}