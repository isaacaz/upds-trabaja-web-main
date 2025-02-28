import {
    CardTitle,
    CardDescription,
    CardHeader,
    CardContent,
    Card,
} from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { IEmpresa } from "@/types";

export default function FullDetailInfoBussines() {
    const { perfil, usuario } = useAuth();

    const bussines = perfil as unknown as IEmpresa;

    return (
        <Card className="w-full ">
            <CardHeader className="border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center space-x-4">
                    <div className="space-y-1">
                        <CardTitle className="text-base">
                            {bussines.nombre}
                        </CardTitle>
                        <CardDescription className="text-sm">
                            {usuario.correo}
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="p-2">
                <div className="border-b border-gray-200 dark:border-gray-800">
                    <CardHeader className="p-4">
                        <CardTitle className="text-md">
                            Datos Personales
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="px-4 flex flex-col gap-2">
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">NIT:{""}</h4>
                            <p className="text-sm leading-loose">
                                {bussines?.nit || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">Area:{""}</h4>
                            <p className="text-sm leading-loose">
                                {bussines?.area || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">Sitio web:</h4>
                            <p className="text-sm leading-loose">
                                {bussines?.sitioWeb || "N/A"}
                            </p>
                        </div>

                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">Responsable:{""}</h4>
                            <p className="text-sm leading-loose">
                                {bussines?.responsable || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">Cargo-responsable:{""}</h4>
                            <p className="text-sm leading-loose">
                                {bussines?.cargoResponsable || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">Dirección:</h4>
                            <p className="text-sm leading-loose">
                                {bussines?.direccion || "N/A"}
                            </p>
                        </div>
                    </CardContent>
                </div>

                <div className="border-b border-gray-200 dark:border-gray-800">
                    <CardHeader className="p-4">
                        <CardTitle className="text-sm">
                            Información General
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="px-4 flex flex-col gap-2">
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm flex-1">
                                Descripción:{""}
                            </h4>
                            <p className="text-sm leading-loose max-w-2xl ">
                                {bussines?.perfil?.descripcion || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">Celular:{""}</h4>
                            <p className="text-sm leading-loose">
                                {bussines?.perfil?.telefonoCelular || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">Teléfono:</h4>
                            <p className="text-sm leading-loose">
                                {bussines?.perfil?.telefonoFijo || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">Ciudad:</h4>
                            <p className="text-sm leading-loose">
                                {bussines?.perfil?.ciudad || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">Estado/Región:{""}</h4>
                            <p className="text-sm leading-loose">
                                {bussines?.perfil?.estadoRegion || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">País:{""}</h4>
                            <p className="text-sm leading-loose">
                                {bussines?.perfil?.pais || "N/A"}
                            </p>
                        </div>
                    </CardContent>
                </div>
            </CardContent>
        </Card>
    );
}
