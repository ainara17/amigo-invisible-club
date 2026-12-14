function generateDraw(participants) {

    //============== Validate participants =================//
    if (participants.length < 2) {
        throw new Error("At least two participants are required");
    }

    let recipients;
    let validDraw = false;

    //============== Generate random draw =================//

    while (!validDraw) {

        // Create a copy of the participants array
        recipients = [...participants];


        //============== Shuffle recipients =================//

        for (let i = recipients.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [recipients[i], recipients[j]] = [recipients[j],recipients[i]];
        }

        //============== Validate assignments =================//

        validDraw = participants.every(
            (participant, index) =>
                participant.id !== recipients[index].id
        );
    }

    //============== Create final assignments =================//

    const assignments = participants.map((participant, index) => ({
        giverId: participant.id,
        recipientId: recipients[index].id
    }));

    return assignments;
}

export default generateDraw;