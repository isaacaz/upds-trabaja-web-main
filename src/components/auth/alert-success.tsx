import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface AlertProps {
    isOpenAlert: boolean;
}

export function AlertSuccessfulPwReset({ isOpenAlert }: AlertProps) {
    const navigate = useNavigate();

    const handleClose = () => {
        navigate("/");
    };

    return (
        <AlertDialog defaultOpen={false} open={isOpenAlert}>
            {/* <AlertDialogTrigger asChild>
                <Button variant="outline">Show Dialog</Button>
            </AlertDialogTrigger> */}
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        ¡Contraseña cambiada con éxito!
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                        Ahora puedes iniciar sesión en la plataforma con tu
                        nueva contraseña.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    {/* <AlertDialogCancel>Cancel</AlertDialogCancel> */}
                    <AlertDialogAction onClick={handleClose}>
                        Continuar
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
