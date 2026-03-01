import React, { useEffect, useRef, useState } from "react";
import styles from './GalleryElement.module.css';

export default function GalleryElement({imgObject}){

    const [loadedA,setLoadedA] = useState(false);
    const [loadedB,setLoadedB] = useState(false);

    return (
        <div className={styles.wrapper}>
            <div className={styles.imgWrapperDiv}>
                <img className={styles.blurred} style={{opacity: `${loadedA? 1 : 0}`, zIndex: 1}} src={imgObject.px20} onLoad={() => setLoadedA(true)}/>
                <img style={{opacity: `${loadedB? 1 : 0}`, zIndex: 2, transition: `${loadedB? '0.5s' : '1s'}`}} src={imgObject.px1000} onLoad={() => setLoadedB(true)}/>
                <div className={styles.circleContainer}>
                    <button type="button" className={styles.circleButton}></button>
                    <button type="button" className={styles.circleButton}></button>
                </div>
            </div>
            <div className={styles.optionsDiv}>
                {/* Click to enlarge */}
            </div>
        </div>
    )
}