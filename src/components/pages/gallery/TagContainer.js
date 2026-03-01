import React, { useEffect, useState } from "react";
import styles from './TagContainer.module.css';
import { useNavigate } from "react-router-dom";
import { capitalizeFirstLetter } from "../../functions/Functions";

export default function TagContainer({tag,imgArray,small}){

    const [tagImgs,setTagImgs] = useState(imgArray);
    const [randImg,setRandImg] = useState(imgArray[Math.floor(Math.random()*imgArray.length)]);

    const [loadedA,setLoadedA] = useState(false);
    const [loadedB,setLoadedB] = useState(false);

    useEffect(() => {
        setTagImgs(() => {
            const newArray = imgArray.filter((imgObj) => imgObj.tags.some((arrTag) => arrTag === tag));
            if(newArray.length > 0){
                setRandImg(newArray[Math.floor(Math.random()*newArray.length)])
            }
            return newArray;
        });
    },[imgArray]);

    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/gallery/${tag}`)
    }

   
    if(small){
        return(
            <div key={`smallCon${tag}`} className={`${styles.tagContainer} ${styles.small}`} onClick={handleClick}>
                <div className={styles.overlay}>
                    <p>{capitalizeFirstLetter(tag)}</p>
                </div>
                <div className={styles.imgContainer}>
                    <img className={styles.blurred} src={randImg? randImg.px20 : imgArray.px20} style={{opacity: `${loadedA? 1 : 0}`, zIndex: 1}} onLoad={() => setLoadedA(true)}/>
                    <img src={randImg? randImg.px1000 : imgArray.px1000} style={{opacity: `${loadedB? 1 : 0}`, zIndex: 2, transition: `${loadedB? '0.5s' : '1s'}`}} onLoad={() => setLoadedB(true)}/>
                </div>
            </div>
        )
    } else {
        return(
            <div key={`largeCon${tag}`} className={`${styles.tagContainer}`} onClick={handleClick}>
                <div className={styles.imgContainer}>
                    <img className={styles.blurred} src={randImg? randImg.px20 : imgArray.px20} style={{opacity: `${loadedA? 1 : 0}`, zIndex: 1}} onLoad={() => setLoadedA(true)}/>
                    <img src={randImg? randImg.px1000 : imgArray.px1000} style={{opacity: `${loadedB? 1 : 0}`, zIndex: 2, transition: `${loadedB? '0.5s' : '1s'}`}} onLoad={() => setLoadedB(true)}/>
                </div>
                <div className={styles.overlay}>
                    <h2>{capitalizeFirstLetter(tag)}</h2>
                </div>
                
            </div>
        )
    }
}