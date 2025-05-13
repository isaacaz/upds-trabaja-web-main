import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface TermsConditionsAlertDialogProps {
    isOpenAlert: boolean;
    onClose: () => void;
    setLoading: () => void;
}

export function TermnsConditionsAlertDialog({
    isOpenAlert,
    onClose,
    setLoading,
}: TermsConditionsAlertDialogProps) {
    const closer = async () => {
        await setLoading();
        onClose();
    };

    return (
        <AlertDialog open={isOpenAlert}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle className="text-center">
                        Términos y condiciones
                    </AlertDialogTitle>
                    <AlertDialogDescription className="text-center">
                        Al registrarte, aceptas nuestros{" "}
                        <a
                            href="/terminos-y-condiciones"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 underline"
                        >
                            términos y condiciones
                        </a>{" "}
                        y nuestra{" "}
                        <a
                            href="/politica-de-privacidad"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 underline"
                        >
                            política de privacidad
                        </a>
                        .
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={closer}>
                        Cancelar
                    </AlertDialogCancel>

                    <AlertDialogAction
                        onClick={() => {
                            onClose();
                            setLoading();
                        }}
                    >
                        Aceptar
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
