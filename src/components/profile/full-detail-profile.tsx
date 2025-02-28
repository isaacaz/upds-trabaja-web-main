import {
    CardTitle,
    CardDescription,
    CardHeader,
    CardContent,
    Card,
} from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { fullName } from "@/helpers";

export default function FullDetailProfile() {
    const { perfil, usuario } = useAuth();
    return (
        <Card className="w-full ">
            <CardHeader className="border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center space-x-4">
                    <div className="space-y-1">
                        <CardTitle className="text-base">
                            {fullName(perfil)}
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
                            <h4 className=" text-sm">NroDocumento:{""}</h4>
                            <p className="text-sm leading-loose">
                                {perfil?.nroDocumento || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">TipoDocumento:{""}</h4>
                            <p className="text-sm leading-loose">
                                {perfil?.tipoDocumento || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">Sexo:</h4>
                            <p className="text-sm leading-loose">
                                {perfil?.sexo || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">EstadoCivil:</h4>
                            <p className="text-sm leading-loose">
                                {perfil?.estadoCivil || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">Nacionalidad:{""}</h4>
                            <p className="text-sm leading-loose">
                                {perfil?.nacionalidad || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">FechaNacimiento:{""}</h4>
                            <p className="text-sm leading-loose">
                                {perfil?.fechaNacimiento?.toLocaleDateString() ||
                                    "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">Dirección:</h4>
                            <p className="text-sm leading-loose">
                                {perfil?.direccion || "N/A"}
                            </p>
                        </div>

                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">
                                LicenciaMotocicleta:{""}
                            </h4>
                            <p className="text-sm leading-loose">
                                {perfil?.licenciaMotocicleta ? "Si" : "No"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className="text-sm">LicenciaVehiculo:{""}</h4>
                            <p className="text-sm leading-loose">
                                {perfil?.licenciaVehiculo ? "Si" : "No"}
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
                            <h4 className=" text-sm">Descripcion:{""}</h4>
                            <p className="text-sm leading-loose">
                                {perfil?.perfil?.descripcion || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">Celular:{""}</h4>
                            <p className="text-sm leading-loose">
                                {perfil?.perfil?.telefonoCelular || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">Telefono:</h4>
                            <p className="text-sm leading-loose">
                                {perfil?.perfil?.telefonoFijo || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">Ciudad:</h4>
                            <p className="text-sm leading-loose">
                                {perfil?.perfil?.ciudad || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">Estadoregion:{""}</h4>
                            <p className="text-sm leading-loose">
                                {perfil?.perfil?.estadoRegion || "N/A"}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-between">
                            <h4 className=" text-sm">Pais:{""}</h4>
                            <p className="text-sm leading-loose">
                                {perfil?.perfil?.pais || "N/A"}
                            </p>
                        </div>
                    </CardContent>
                </div>
            </CardContent>
        </Card>
    );
}
