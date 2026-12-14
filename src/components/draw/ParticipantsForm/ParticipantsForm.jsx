import { useState } from "react";
import styles from "./ParticipantsForm.module.css";

function ParticipantsForm({
    onAdd,
    participants,
    categories,
    categoriesLoading,
    categoriesError
}) {

    const [name, setName] = useState("");
    const [selectedInterests, setSelectedInterests] = useState([]);
    const [customInterests, setCustomInterests] = useState("");
    const [error, setError] = useState("");


    //============== Toggle selected interest =================//

    const toggleInterest = (slug) => {

        setSelectedInterests((prev) => {

            if (prev.includes(slug)) {
                return prev.filter((interest) => interest !== slug);
            }

            return [...prev, slug];
        });
    };


    //============== Handle form submission =================//

    const handleSubmit = (event) => {

        event.preventDefault();

        const trimmedName = name.trim();

        if (!trimmedName) {
            setError("Please enter a name.");
            return;
        }

        const nameExists = participants.some(
            (participant) =>
                participant.name.toLowerCase() === trimmedName.toLowerCase()
        );

        if (nameExists) {
            setError("This participant already exists.");
            return;
        }


        //============== Format custom interests =================//

        const interests = customInterests
            .split(",")
            .map((interest) => interest.trim())
            .filter((interest) => interest !== "");


        //============== Add participant =================//

        onAdd(trimmedName, selectedInterests, interests);

        setName("");
        setSelectedInterests([]);
        setCustomInterests("");
        setError("");
    };


    return (
        <form className={styles.form} onSubmit={handleSubmit}>

            <h2>Add a participant</h2>


            {/*============== Participant name =================*/}

            <div className={styles.formGroup}>

                <label htmlFor="participantName">
                    Name
                </label>

                <input
                    id="participantName"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter a name"
                />

            </div>


            {/*============== Category interests =================*/}

            <div className={styles.formGroup}>

                <p>Interests (optional)</p>

                <small>
                    Select the categories that match their interests.
                </small>

                {categoriesLoading && (
                    <p>Loading categories...</p>
                )}

                {categoriesError && (
                    <p role="alert">{categoriesError}</p>
                )}

                <div className={styles.categories}>

                    {categories.map((category) => (

                        <button
                            key={category.slug}
                            type="button"
                            aria-pressed={selectedInterests.includes(category.slug)}
                            className={
                                selectedInterests.includes(category.slug)
                                    ? styles.categoryButton + " " + styles.selected
                                    : styles.categoryButton
                            }
                            onClick={() => toggleInterest(category.slug)}
                        >
                            {category.name}
                        </button>

                    ))}

                </div>

            </div>


            {/*============== Custom interests =================*/}

            <div className={styles.formGroup}>

                <label htmlFor="customInterests">
                    Other interests (optional)
                </label>

                <input
                    id="customInterests"
                    type="text"
                    value={customInterests}
                    onChange={(event) => setCustomInterests(event.target.value)}
                    placeholder="Reading, photography, music..."
                />

                <small>
                    Separate interests with commas.
                </small>

            </div>


            {/*============== Form validation =================*/}

            {error && (
                <p className={styles.error} role="alert">
                    {error}
                </p>
            )}

            <button
                type="submit"
                className={styles.submitButton}
            >
                Add participant
            </button>

        </form>
    );
}

export default ParticipantsForm;