import { useState } from "react";
import styles from "./ParticipantsForm.module.css";

function ParticipantForm({ onAdd, participants }) {
    const [name, setName] = useState("");
    const [customInterests, setCustomInterests] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        const trimmedName = name.trim();

        if (!trimmedName) {
            setError("Please enter a name");
            return;
        }
        const nameExists = participants.some(
            (participant) =>
                participant.name.toLowerCase() === trimmedName.toLowerCase()

        );

        if (nameExists) {
            setError("This participant already exists");
            return;
        }
        const interests = customInterests
            .split(",")
            .map((interest) => interest.trim())
            .filter((interest) => interest !== "");

        onAdd(trimmedName, [], interests);

        setName("");
        setCustomInterests("");
        setError("");

    };


    return (
        <form className={styles.form} onSubmit={handleSubmit}>

            <h2>Add a participant</h2>

            <div className={styles.formGroup}>
                <label htmlFor="participantName">
                    Name
                </label>

                <input
                    id="participantName"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter a name" />

            </div>
            <div className={styles.formGroup}>
                <label htmlFor="customInterests">
                    Interests (optional)
                </label>

                <input
                    id="customInterests"
                    type="text"
                    value={customInterests}
                    onChange={(event) => setCustomInterests(event.target.value)}
                    placeholder="Reading, photography, music..." />

                <small>
                    Separate interests with comas
                </small>

            </div>
            {error && (
                <p className={styles.error} role="alert">
                    {error}
                </p>
            )}
            <button type="submit" className={styles.submitButton}>Add participant</button>

        </form>
    )
};

export default ParticipantForm