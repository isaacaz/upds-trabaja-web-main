export const shuffleArray = (
    arr = Array.from({ length: 24 }, (_, i) => i + 1)
) => {
    const originalArray = [...arr];

    for (let i = originalArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [originalArray[i], originalArray[j]] = [
            originalArray[j],
            originalArray[i],
        ];
    }

    const uniqueArray = [...new Set(originalArray)];

    return uniqueArray;
};
