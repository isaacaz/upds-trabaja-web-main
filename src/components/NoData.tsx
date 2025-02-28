const NoData = () => {
    return (
        <div className="flex items-center flex-col gap-10 justify-center">
            <img
                src="/upds-trabaja/img/icons/empty.png"
                className="w-40 h-40 object-cover"
            />
            <p className="text-center text-xl">
                No se han encontrado resultados
            </p>
        </div>
    );
};
export default NoData;
