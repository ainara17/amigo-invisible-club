import { useDraw } from "../../context/DrawContext";


import ParticipantForm from "../../components/draw/ParticipantsForm/ParticipantsForm";
import ParticipantsList from "../../components/draw/ParticipantsList/ParticipantsList";

function DrawPage() {
    const { draw, addParticipant, removeParticipant } = useDraw();

    return (
        <>
            <h1>Organize a draw</h1>
            <ParticipantForm
                onAdd={addParticipant}
                participants={draw.participants} />

            <ParticipantsList
                participants={draw.participants}
                onRemove={removeParticipant} />

        </>

    );
}

export default DrawPage