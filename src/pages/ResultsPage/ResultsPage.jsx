import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDraw } from "../../context/DrawContext";
import GiftReveal from "../../components/draw/GiftReveal/GiftReveal";
import resultsBanner from "../../assets/results-banner.png";

import styles from "./ResultsPage.module.css";

function ResultsPage() {

    const navigate = useNavigate();

    const { draw, setActiveRecipientId, resetDraw } = useDraw();

    const [selectedParticipantId, setSelectedParticipantId] = useState("");
    const [isRevealed, setIsRevealed] = useState(false);


    //============== Find participant assignment =================//

    const assignment = draw.assignments.find(
        (assignment) => assignment.giverId === selectedParticipantId
    );


    //============== Find recipient =================//

    const recipient = draw.participants.find(
        (participant) => participant.id === assignment?.recipientId
    );


    //============== Change selected participant =================//
    const handleParticipantChange = (event) => {

        setSelectedParticipantId(event.target.value);
        setIsRevealed(false);
        setActiveRecipientId(null);

    };


    //============== Reveal recipient =================//

    const handleReveal = () => {
        if (recipient) {
            setIsRevealed(true);
        }
    };

    //============== Hide recipient =================//

    const handleHide = () => {
        setIsRevealed(false);
        setSelectedParticipantId("");
        setActiveRecipientId(null);
    };

    //============== View gift recommendations =================//

    const handleViewGifts = () => {

        if (recipient) {
            setActiveRecipientId(recipient.id);
            navigate("/products");
        }
    };

    //============== Reset current draw =================//

    const handleReset = () => {

        const confirmed = window.confirm(
            "Are you sure you want to reset the draw? All participants and assignments will be deleted."
        );

        if (confirmed) {
            resetDraw();
            setSelectedParticipantId("");
            setIsRevealed(false);

            navigate("/draw");
        }
    };

    //============== Check active draw =================//

    if (draw.assignments.length === 0) {
        return (
            <div className={styles.page}>

                <h1>No active draw</h1>

                <p>Organize a draw to discover your secret recipient.</p>

                <Link to="/draw" className={styles.emptyButton}>
                    Organize a draw
                </Link>

            </div>
        );
    }


    return (
        <>

            <header className={styles.header}>

                <img
                    src={resultsBanner}
                    alt=""
                    className={styles.bannerImage}
                />

                <div className={styles.overlay}></div>

                <div className={styles.headerContent}>

                    <p className={styles.eyebrow}>
                        A little Christmas secret
                    </p>

                    <h1>Discover your recipient</h1>

                    <p className={styles.description}>
                        Find out who you will surprise this Christmas.
                    </p>

                </div>

            </header>
            <div className={styles.page}>


                {/*============== Participant selection =================*/}

                {!isRevealed && (
                    <section className={styles.selectionSection}>

                        <label htmlFor="participant">
                            Select your name
                        </label>

                        <select
                            id="participant"
                            value={selectedParticipantId}
                            onChange={handleParticipantChange}
                        >

                            <option value="">
                                Choose your name
                            </option>

                            {draw.participants.map((participant) => (
                                <option
                                    key={participant.id}
                                    value={participant.id}
                                >
                                    {participant.name}
                                </option>
                            ))}

                        </select>

                        <button
                            type="button"
                            disabled={!recipient}
                            onClick={handleReveal}
                        >
                            Reveal my recipient
                        </button>

                    </section>
                )}


                {/*============== Recipient reveal =================*/}

                {isRevealed && recipient && (
                    <GiftReveal
                        recipient={recipient}
                        budget={draw.budget}
                        onHide={handleHide}
                        onViewGifts={handleViewGifts}
                    />
                )}

                {/*============== Reset draw =================*/}

                {!isRevealed && (
                    <section className={styles.resetSection}>

                        <h3>Want to start over?</h3>

                        <p>
                            Reset the current draw to organize a new gift exchange.
                        </p>

                        <button
                            type="button"
                            className={styles.resetButton}
                            onClick={handleReset}
                        >
                            Reset draw
                        </button>

                    </section>
                )}
            </div>
        </>
    );
}

export default ResultsPage;