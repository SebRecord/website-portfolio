import React, { useEffect, useRef, useState } from "react";
import styles from './ImageViewer.module.css';
import { useNavigate, useSearchParams } from "react-router-dom";
import { imgArray2 } from "./ImgArray";

export default function ImageViewer() {

    const navigate = useNavigate()

    const [searchParams, setSearchParams] = useSearchParams();

    const [tag,setTag] = useState('');
    const [imgName,setImgName] = useState('');
    const [index,setIndex] = useState(0);
    const [tagImgs,setTagImgs] = useState([]);

    const touchStartX = useRef(0);
    const touchEndX = useRef(0);

    const SWIPE_THRESHOLD = 50; // minimum px to count as swipe

    const handleClickBack = () => {
        navigate(`/gallery/${tag}`)
    }
    
    useEffect(() => {
        setTag(searchParams.get('tag'));
        setImgName(searchParams.get('img'));
    },[searchParams]);

    useEffect(() => {
        if(tagImgs.length > 0){
            const newIndex = tagImgs.findIndex((obj) => obj.imgName === imgName);
            if(newIndex > -1){
                setIndex(newIndex);
            } else {
                setIndex(0);
            }
        }
    },[imgName,tagImgs])

    useEffect(() => {
        setTagImgs(() => {
            if(tag === 'all'){
                return imgArray2;
            } else {
                return imgArray2.filter((imgObj) => imgObj.tags.some((arrTag) => arrTag === tag));
            }
        });
    },[imgArray2,tag]);

    const previousImg = () => {
        setIndex((prev) => {
            if(prev <= 0){
                return 0;
            } else {
                return prev - 1
            }
        })
    }

    const nextImg = () => {
        setIndex((prev) => {
            if(prev >= tagImgs.length - 1){
                return tagImgs.length - 1;
            } else {
                return prev + 1
            }
        })
    }

    useEffect(() => {
        if(tagImgs.length > 0){
            if(tagImgs[index].imgName !== searchParams.get('img')){
                setSearchParams((searchParams) => {
                    searchParams.set('img',tagImgs[index].imgName);
                    return searchParams;
                })
                console.log(tagImgs[index].imgName);
            }
        }
    },[index]);

    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchMove = (e) => {
        touchEndX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = () => {
        const distance = touchStartX.current - touchEndX.current;

        if (distance > SWIPE_THRESHOLD) {
            // Swiped left → next image
            nextImg();
        } else if (distance < -SWIPE_THRESHOLD) {
            // Swiped right → previous image
            previousImg();
        }
    };

    return (
        <main>
            <section className={styles.top}>

            </section>
            <section className={styles.middle}>
                <div className={styles.imageReel} onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd} style={{left: `-${index*100}cqw`,gridTemplateColumns: `repeat(${tagImgs.length},100cqw)`}}>
                    {tagImgs.map((imgObject) => <div><img src={imgObject.px2000}/></div>)}
                </div>
            </section>
            <section className={styles.bottom}>
                <button type="button" className={styles.back} onClick={handleClickBack}>Back</button>
                <div className={styles.bottomNav}>
                    <button type="button" disabled={index === 0} className={styles.previous} onClick={previousImg}>Previous</button>
                    <div>{index+1}/{tagImgs.length}</div>
                    <button type="button" disabled={index === tagImgs.length - 1} className={styles.next} onClick={nextImg}>Next</button>
                </div>
            </section>
        </main>
    )
}