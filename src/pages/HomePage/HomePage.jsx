import Hero from "../../components/Hero/Hero.jsx";
import stepOne from "../../assets/step-one.png";
import stepTwo from "../../assets/step-two.png";
import stepThree from "../../assets/step-three.png";
import styles from "./HomePage.module.css"

function HomePage() {


    return (
        <div>
            <Hero />
            {/* How it works */}
            <section className={styles.howItWorks}>

                <header className={styles.sectionHeader}>

                    <p className={styles.eyebrow}>
                        A little Christmas magic
                    </p>

                    <h2 className={styles.sectionTitle}>
                        How it works
                    </h2>

                </header>

                <ol className={styles.steps}>

                    {/* Step 01 */}
                    <li className={styles.step}>


                        <img
                            className={styles.stepImage}
                            src={stepOne}
                            alt=""
                        />


                        <h3 className={styles.stepTitle}>
                            Gather your people
                        </h3>

                        <p className={styles.stepDescription}>
                            Add your favourite people, their interests
                            and a gift budget.
                        </p>

                    </li>

                    {/* Step 02 */}
                    <li className={styles.step}>


                        <img
                            className={styles.stepImage}
                            src={stepTwo}
                            alt=""
                        />



                        <h3 className={styles.stepTitle}>
                            Make it a secret
                        </h3>

                        <p className={styles.stepDescription}>
                            Draw names and discover who you're
                            gifting to this Christmas.
                        </p>

                    </li>

                    {/* Step 03 */}
                    <li className={styles.step}>


                        <img
                            className={styles.stepImage}
                            src={stepThree}
                            alt=""
                        />



                        <h3 className={styles.stepTitle}>
                            Find the perfect gift
                        </h3>

                        <p className={styles.stepDescription}>
                            Explore thoughtful gift ideas based
                            on their interests and budget.
                        </p>

                    </li>

                </ol>

            </section>
        </div>
    )
}

export default HomePage