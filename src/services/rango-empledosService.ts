import updsApi from "@/api/updsApi";
import { IRangoEmpleados } from "@/types/empresa/rango_empleados";

const getEmployeeRangeData = async () => {
    const { data } = await updsApi<IRangoEmpleados[]>(
        `/empresas/rango-empleados`
    );
    return data;
};

export default {
    getEmployeeRangeData,
};
