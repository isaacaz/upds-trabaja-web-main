export const determineColumnsSkeleton = (width: number) => {
    if (width <= 540) {
        return 1;
    } else if (width <= 1048) {
        return 4;
    } else {
        return 6;
    }
};
