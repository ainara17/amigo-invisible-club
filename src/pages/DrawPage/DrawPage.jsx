import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDraw } from "../../context/DrawContext";

import drawBanner from "../../assets/draw-banner.png";
import ParticipantsForm from "../../components/draw/ParticipantsForm/ParticipantsForm";
import ParticipantsList from "../../components/draw/ParticipantsList/ParticipantsList";
import useCategories from "../../hooks/useCategories";

import styles from "./DrawPage.module.css";

function DrawPage() {

    const navigate = useNavigate();
    const [error, setError] = useState("");

    const {
        draw,
        addParticipant,
        removeParticipant,
        updateBudget,
        createDraw
    } = useDraw();


    //============== Handle draw =================//

    const handleDraw = () => {

        setError("");

        if (draw.assignments.length > 0) {
            const confirmed = window.confirm(
                "A draw already exists. Starting a new draw will replace all current assignments. Do you want to continue?"
            );
            if (!confirmed) return;
        }
        try {

            createDraw();

            navigate("/results");

        } catch (error) {

            setError(error.message);

        }
    };

    const {
        categories,
        loading: categoriesLoading,
        error: categoriesError
    } = useCategories();

    return (

        <>
            {/*============== Page banner =================*/}
            <header className={styles.header}>

                <img
                    src={drawBanner}
                    alt=""
                    className={styles.bannerImage}
                />

                <div className={styles.overlay}></div>

                <div className={styles.headerContent}>

                    <p className={styles.eyebrow}>
                        Let the Christmas magic begin
                    </p>

                    <h1>Organize a draw</h1>

                    <p className={styles.description}>
                        Gather your people and plan the perfect gift exchange.
                    </p>

                </div>

            </header>

            <div className={styles.page}>



                {/*============== Gift budget =================*/}

                <section className={styles.budgetSection}>

                    <div>
                        <h2>Gift budget</h2>
                        <p>Set a maximum budget for each gift.</p>
                    </div>

                    <div className={styles.budgetInput}>

                        <label htmlFor="budget">Maximum budget ($)</label>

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


                {/*============== Participants =================*/}

                <div className={styles.participantsSection}>

                    <ParticipantsForm
                        onAdd={addParticipant}
                        participants={draw.participants}
                        categories={categories}
                        categoriesLoading={categoriesLoading}
                        categoriesError={categoriesError}
                    />

                    <ParticipantsList
                        participants={draw.participants}
                        onRemove={removeParticipant}
                    />

                </div>


                {/*============== Start draw =================*/}

                <section className={styles.drawSection}>

                    <h2>Ready to make it a secret?</h2>

                    <p>
                        Let the Christmas magic decide who gives to whom.
                    </p>

                    {error && (
                        <p className={styles.error} role="alert">
                            {error}
                        </p>
                    )}

                    <button
                        type="button"
                        className={styles.drawButton}
                        onClick={handleDraw}
                    >
                        {draw.assignments.length > 0 ? "Repeat draw" : "Start draw"}
                    </button>

                </section>

            </div>
        </>

    );
}

export default DrawPage;