import { useDraw } from "../../context/DrawContext";


import ParticipantForm from "../../components/draw/ParticipantsForm/ParticipantsForm";
import ParticipantsList from "../../components/draw/ParticipantsList/ParticipantsList";

import styles from "./DrawPage.module.css";

function DrawPage() {
    const { draw, addParticipant, removeParticipant, updateBudget } = useDraw();

    return (
        <div className={styles.page}>

            <header className={styles.header}>
                <p>Let the Christmas magic begin</p>
                <h1>Organize a draw</h1>
                <p>Gather your people and plan the perfect gift exchange.</p>
            </header>

            <section className={styles.budgetSection}>

                <div>
                    <h2>Gift budget</h2>
                    <p>Set a maximum budget for each gift.</p>
                </div>

                <div className={styles.budgetInput}>
                    <label htmlFor="budget">Maximum budget</label>

                    <input
                        id="budget"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="25"
                        value={draw.budget === 0 ? "" : draw.budget}
                        onChange={(event) => updateBudget(event.target.value)}
                    />
                </div>

            </section>

            <div className={styles.participantsSection}>

                <ParticipantForm
                    onAdd={addParticipant}
                    participants={draw.participants}
                />

                <ParticipantsList
                    participants={draw.participants}
                    onRemove={removeParticipant}
                />

            </div>

        </div>

    );
}

export default DrawPage