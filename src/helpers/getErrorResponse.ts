export const getErrorResponse = (msg?: string) => {
    return (
        msg ??
        "Upss algo salio mal, vuelve a intentarlo nuevamente. Si el error persiste contacta con un administrador"
    );
};
