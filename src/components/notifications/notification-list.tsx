import formatDistanceToNow from "date-fns/formatDistanceToNow";
import es from "date-fns/locale/es";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { NotificationUserType } from "@/services/notification-service";
import { Link } from "react-router-dom";
import { SheetClose } from "../ui/sheet";
import { useNotificationUpdate } from "@/hooks/notifications/use-notification-update";

const urls: { [key: string]: string } = {
    "Nueva Postulación": "/home/empresa/convocatorias",
    "Nueva Convocatoria": "/home",
    "Postulación Aceptada": "/home",
};
interface MailListProps {
    items: NotificationUserType[];
}

export function MailList({ items }: MailListProps) {
    const { markAsReadMutation } = useNotificationUpdate();

    return (
        <ScrollArea className="h-[calc(100vh-14rem)]">
            <div className="flex flex-col gap-2 pt-0">
                {items.map((item) => {
                    const url =
                        urls[item.notification.notificationType.name] +
                            item.notification.url ?? "";

                    return (
                        <button
                            key={item.id}
                            className={cn(
                                "flex flex-col items-start gap-2 rounded-lg border p-3 text-left text-sm transition-all hover:bg-accent"
                                //    mail.selected === item.id && "bg-muted"
                            )}
                            // onClick={() =>
                            //     setMail({
                            //         ...mail,
                            //         selected: item.id,
                            //     })
                            // }
                        >
                            <SheetClose asChild>
                                <Link
                                    to={url}
                                    onClick={() =>
                                        markAsReadMutation.mutate(item.id)
                                    }
                                >
                                    <div className="flex w-full flex-col gap-1">
                                        <div className="flex items-center">
                                            <div className="flex items-center gap-2">
                                                <div className="font-semibold">
                                                    {
                                                        item.notification
                                                            .notificationType
                                                            .name
                                                    }
                                                </div>
                                                {!item.seen && (
                                                    <span className="flex h-2 w-2 rounded-full bg-blue-600" />
                                                )}
                                            </div>
                                            <div
                                                className={cn(
                                                    "ml-auto text-xs"
                                                    /*   mail.selected === item.id
                                        ? "text-foreground"
                                        : "text-muted-foreground" */
                                                )}
                                            >
                                                {formatDistanceToNow(
                                                    new Date(
                                                        item.notification.createdDate
                                                    ),
                                                    {
                                                        addSuffix: true,
                                                        locale: es,
                                                    }
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="line-clamp-4 text-xs text-muted-foreground">
                                        {item.notification.description}
                                    </div>
                                </Link>
                            </SheetClose>
                        </button>
                    );
                })}
            </div>
        </ScrollArea>
    );
}
