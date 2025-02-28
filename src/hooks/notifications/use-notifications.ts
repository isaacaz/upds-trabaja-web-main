import { useQuery } from "@tanstack/react-query";
import notificationService from "@/services/notification-service";

export const useNotifications = () => {
    const notificationsQuery = useQuery({
        queryKey: ["notifications"],
        queryFn: () => notificationService.getAllData(),
    });

    return {
        notificationsQuery,
    };
};
