export interface IReponseData<T> {
    items: T[];
    paginationInfo: {
        nextPage: number | null;
        totalItems: number;
        itemsPerPage: number;
        totalPages: number;
    };
}
