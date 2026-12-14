import { useRef, useEffect } from "react";

import background from "../../assets/hero-background.png";
import midground from "../../assets/hero-midground.png";
import foreground from "../../assets/hero-foreground.png";

import styles from "./Hero.module.css";

function Hero() {

    const heroRef = useRef(null);


    //============== Mouse parallax effect =================//

    useEffect(() => {

        const hero = heroRef.current;

        const handleMouseMove = (event) => {

            const rect = hero.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            hero.style.setProperty("--mouse-x", x);
            hero.style.setProperty("--mouse-y", y);
        };


        //============== Reset mouse position =================//

        const handleMouseLeave = () => {

            hero.style.setProperty("--mouse-x", 0);
            hero.style.setProperty("--mouse-y", 0);
        };


        //============== Event listeners =================//

        hero.addEventListener("mousemove", handleMouseMove);
        hero.addEventListener("mouseleave", handleMouseLeave);


        //============== Cleanup =================//

        return () => {

            hero.removeEventListener("mousemove", handleMouseMove);
            hero.removeEventListener("mouseleave", handleMouseLeave);
        };

    }, []);


    return (
        <section className={styles.hero} ref={heroRef}>

            {/*============== Background layer =================*/}

            <img
                src={background}
                className={styles.background}
                alt=""
            />

            {/*============== Background overlay =================*/}

            <div className={styles.overlay}></div>

            {/*============== Editorial headline =================*/}

            <div className={styles.headline}>

                <h1 className={styles.title}>

                    <span className={styles.firstLine}>
                        The art of
                    </span>

                    <span className={styles.secondLine}>
                        Christmas
                    </span>

                    <span className={styles.thirdLine}>
                        Gifting
                    </span>

                </h1>

            </div>

            {/*============== Hands and gift layer =================*/}

            <img
                src={midground}
                className={styles.midground}
                alt=""
            />

            {/*============== Foreground layer =================*/}

            <img
                src={foreground}
                className={styles.foreground}
                alt=""
            />

        </section>
    );
}

export default Hero;