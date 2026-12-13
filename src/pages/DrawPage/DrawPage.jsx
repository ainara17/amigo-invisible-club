import { useDraw } from "../../context/DrawContext";
import ParticipantForm from "../../components/draw/ParticipantsForm/ParticipantsForm";

function DrawPage () {
    const { draw, addParticipant } = useDraw();

    return (
        <>
            <h1>Organize a draw</h1>
            <ParticipantForm 
            onAdd={addParticipant}
            participants={draw.participants} />
        
        </>

    )
}

export default DrawPage