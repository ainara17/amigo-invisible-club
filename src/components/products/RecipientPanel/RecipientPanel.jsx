import { Gift, Sparkles, X } from "lucide-react";

import formatInterests from "../../../utils/formatInterests";
import formatPrice from "../../../utils/formatPrice";

import styles from "./RecipientPanel.module.css";

function RecipientPanel({
    recipient,
    budget,
    onClear,
    onRecommend
}) {

    const interests = formatInterests(recipient);

    return (
        <aside className={styles.panel}>

            {/*============== Panel header =================*/}

            <div className={styles.header}>

                <Gift size={28} />

                <button
                    type="button"
                    className={styles.closeButton}
                    onClick={onClear}
                    aria-label="Clear recipient"
                >
                    <X size={20} />
                </button>

            </div>

            <p className={styles.subtitle}>
                Finding a gift for...
            </p>

            <h2 className={styles.recipientName}>
                {recipient.name}
            </h2>


            {/*============== Gift budget =================*/}

            <div className={styles.section}>

                <h3>Maximum budget</h3>

                <p className={styles.budget}>
                    {formatPrice(budget)}
                </p>

            </div>


            {/*============== Recipient interests =================*/}

            <div className={styles.section}>

                <h3>Their interests</h3>

                {interests.length > 0 ? (

                    <ul className={styles.interests}>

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


            {/*============== Gift recommendations =================*/}

            <button
                type="button"
                className={styles.recommendButton}
                onClick={onRecommend}
            >
                <Sparkles size={18} />
                Recommended gifts
            </button>

            <p className={styles.description}>
                Discover gift ideas based on their interests
                and your budget.
            </p>

        </aside>
    );
}

export default RecipientPanel;