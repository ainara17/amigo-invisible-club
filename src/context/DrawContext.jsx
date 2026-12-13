import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import generateDraw from "../utils/generateDraw";

const DrawContext = createContext();

const initialDraw = {
    budget: 0,
    participants: [],
    assignments: []
};

export function DrawProvider({ children }) {
    const [draw, setDraw] = useLocalStorage(
        "amigoInvisibleDraw",
        initialDraw

    );

    const [activeRecipientId, setActiveRecipientId] = useLocalStorage(
        "activeRecipientId",
        null
    );



    //============== Update gift bidget =================//
    const updateBudget = (budget) => {
        setDraw((prev) => ({
            ...prev,
            budget: Number(budget)
        }));
    };



    //============== Add new participant =================//
    const addParticipant = (name, interests = [], customInterests = []) => {
        const participant = {
            id: crypto.randomUUID(),
            name: name.trim(),
            interests,
            customInterests
        };

        setDraw((prev) => ({
            ...prev,
            participants: [...prev.participants, participant],
            assignments: []

        }));

        setActiveRecipientId(null);
    };


    //============== Remove participant =================//
    const removeParticipant = (id) => {
        setDraw((prev) => ({
            ...prev,
            participants: prev.participants.filter(
                (participant) => participant.id !== id
            ),
            assignments: []

        }));

        setActiveRecipientId(null)
    };


    //============== Reset current draw =================//
    const resetDraw = () => {
        setDraw(initialDraw);
        setActiveRecipientId(null);
    };

    //============== Generate draw assignments =================//
    const createDraw = () => {

        if (!Number.isFinite(draw.budget) || draw.budget <= 0) {
            throw new Error("Please enter a valid gift budget.");
        }

        if (draw.participants.length < 2) {
            throw new Error("At least two participants are required.");
        }

        const assignments = generateDraw(draw.participants);

        setDraw((prev) => ({
            ...prev,
            assignments
        }));

        setActiveRecipientId(null);
    };


    return (
        <DrawContext.Provider
            value={{
                draw,
                updateBudget,
                addParticipant,
                removeParticipant,
                createDraw,
                resetDraw,
                activeRecipientId,
                setActiveRecipientId
            }}
        >
            {children}
        </DrawContext.Provider>
    );
}

export function useDraw() {
    return useContext(DrawContext);
}