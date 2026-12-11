import background from "../../assets/hero-background.png";
import midground from "../../assets/hero-midground.png";
import foreground from "../../assets/hero-foreground.png";
import styles from "./Hero.module.css";

function Hero() {
    return (
         <section className={styles.hero}>

            {/* Background layer */}
            <img
                src={background}
                className={styles.background}
                alt=""
            />

            {/* Background overlay */}
            <div className={styles.overlay}></div>

            {/* Editorial headline */}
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

            {/* Hands and gift layer */}
            <img
                src={midground}
                className={styles.midground}
                alt=""
            />

            {/* Foreground layer */}
            <img
                src={foreground}
                className={styles.foreground}
                alt=""
            />

            {/* Vintage vignette */}
            <div className={styles.vignette}></div>

            {/* Slogan and call to action */}
            <div className={styles.actions}>

                <p className={styles.slogan}>
                    One draw, one secret, one surprise.
                </p>

               
            </div>

        </section>
    );
}

export default Hero;