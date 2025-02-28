import { Notification } from "../notifications/notification";
import { IoMdNotifications } from "react-icons/io";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetClose,
} from "@/components/ui/sheet";
import { useNotifications } from "@/hooks/notifications/use-notifications";

export function NotificationPopup() {
    const isHome = location.pathname === import.meta.env.VITE_BASE_URL;

    const { notificationsQuery } = useNotifications();

    const notifications = notificationsQuery.data ?? [];

    const unredNotifications = notifications.filter((n) => !n.seen).length;

    return (
        <div className="notifications">
            <Sheet>
                <SheetTrigger>
                    <div className="relative">
                        <IoMdNotifications
                            size={30}
                            color={isHome ? "#5e5c5c" : "#fff"}
                        />
                        {unredNotifications > 0 && (
                            <div className="absolute top-0 right-0 bg-sky-400 rounded-full size-4 text-xs animate-pulse text-white">
                                {unredNotifications > 9
                                    ? "9+"
                                    : unredNotifications}
                            </div>
                        )}
                    </div>
                </SheetTrigger>

                <SheetContent className="w-full sm:w-[32rem]  sm:max-w-2xl">
                    <SheetClose asChild>CERRAR</SheetClose>
                    <Notification notifications={notifications} />
                </SheetContent>
            </Sheet>

            {/* <Popover>
                <PopoverTrigger>
                    <IoMdNotifications
                        size={30}
                        color={isHome ? "#5e5c5c" : "#fff"}
                    />
                </PopoverTrigger>
                <PopoverContent className="w-full max-w-sm">
                    <Notification notifications={notificaciones.slice(0, 10)} />

                    <PopoverArrow />
                </PopoverContent>
            </Popover> */}
        </div>
    );
}
