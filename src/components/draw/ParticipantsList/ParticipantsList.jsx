import { Trash2 } from "lucide-react";
import formatInterests from "../../../utils/formatInterests";

import styles from "./ParticipantsList.module.css";

function ParticipantsList({ participants, onRemove }) {

    return (
        <section className={styles.container}>

            <h2>Participants ({participants.length})</h2>

            {participants.length === 0 ? (
                <p className={styles.empty}>
                    No participants added yet
                </p>
            ) : (
                <ul className={styles.list}>

                    {participants.map((participant) => {

                        const interests = formatInterests(participant);

                        return (
                            <li
                                key={participant.id}
                                className={styles.participant}
                            >

                                <div className={styles.participantInfo}>

                                    <h3>{participant.name}</h3>

                                    {interests.length > 0 && (
                                        <p>{interests.join(", ")}</p>
                                    )}

                                </div>

                                <button
                                    type="button"
                                    className={styles.removeButton}
                                    onClick={() => onRemove(participant.id)}
                                    aria-label={"Remove " + participant.name}
                                >
                                    <Trash2 size={18} />
                                </button>

                            </li>
                        );
                    })}

                </ul>
            )}

        </section>
    );
}

export default ParticipantsList;