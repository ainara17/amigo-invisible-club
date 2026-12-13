import Hero from "../../components/Hero/Hero.jsx";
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

                    <p className={styles.sectionDescription}>
                        Three simple steps to make Christmas gifting special.
                    </p>

                </header>

                <ol className={styles.steps}>

                    {/* Step 01 */}
                    <li className={styles.step}>

                        <span className={styles.stepNumber}>
                            01
                        </span>

                      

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

                        <span className={styles.stepNumber}>
                            02
                        </span>

                        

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

                        <span className={styles.stepNumber}>
                            03
                        </span>

                       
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