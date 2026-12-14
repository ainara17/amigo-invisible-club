import { Gift, EyeOff } from "lucide-react";
import formatInterests from "../../../utils/formatInterests";
import formatPrice from "../../../utils/formatPrice";

import styles from "./GiftReveal.module.css";

function GiftReveal({ recipient, budget, onHide, onViewGifts }) {

    const interests = formatInterests(recipient);

    return (
        <section className={styles.card}>

            <Gift size={40} className={styles.icon} />

            <p className={styles.subtitle}>
                Your secret recipient is...
            </p>

            <h2 className={styles.recipientName}>
                {recipient.name}
            </h2>


            {/*============== Recipient information =================*/}

            <div className={styles.information}>

                <div className={styles.budget}>

                    <h3>Gift budget</h3>

                    <p>{formatPrice(budget)}</p>

                </div>

                <div className={styles.interests}>

                    <h3>Interests</h3>

                    {interests.length > 0 ? (
                        <ul className={styles.interestsList}>

                            {interests.map((interest) => (
                                <li key={interest}>
                                    {interest}
                                </li>
                            ))}

                        </ul>
                    ) : (
                        <p>No interests specified.</p>
                    )}

                </div>

            </div>


            {/*============== Recipient actions =================*/}

            <div className={styles.actions}>

                <button
                    type="button"
                    className={styles.giftsButton}
                    onClick={onViewGifts}
                >
                    <Gift size={18} />
                    Find gift ideas
                </button>

                <button
                    type="button"
                    className={styles.hideButton}
                    onClick={onHide}
                >
                    <EyeOff size={18} />
                    Hide my result
                </button>

            </div>

        </section>
    );
}

export default GiftReveal;