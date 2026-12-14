function formatInterests(participant) {

    //============== Format category interests =================//

    const categoryInterests = participant.interests.map((interest) =>
        interest
            .replaceAll("-", " ")
            .replace(/\b\w/g, (letter) => letter.toUpperCase())
    );


    //============== Combine all interests =================//

    const interests = [
        ...categoryInterests,
        ...participant.customInterests
    ];

    return [...new Set(interests)];
}

export default formatInterests;