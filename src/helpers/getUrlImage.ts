export const getUrlImage = (resourceId?: string) => {
    const url =
        import.meta.env.VITE_UPDS_DRIVE_BASE_URL +
        `/file/resource/${resourceId}`;

    return resourceId ? url : "";
};
