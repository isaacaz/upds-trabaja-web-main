import notificationService from "@/services/notification-service";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useNotificationUpdate = () => {
    const client = useQueryClient();

    const markAsReadMutation = useMutation({
        mutationFn: (id: number) => notificationService.markAsRead(id),
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["notifications"],
            });
        },
        onError: (e: any) => {
            console.log("🚀 ~ useNotificationUpdate ~ e:", e);
        },
    });

    return {
        markAsReadMutation,
    };
};
