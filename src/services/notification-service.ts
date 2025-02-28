import { IUsuario } from "@/types";
import updsApi from "../api/updsApi";

export type NotificationUserType = {
    id: number;
    idNotification: number;
    notification: NotificationType;
    seen: boolean;
};

export type NotificationType = {
    createdDate: Date;
    description: string;
    id: number;
    idActionType: number;
    idNotificationType: number;
    idSender: number;
    sender: IUsuario;
    url: string;
    notificationType: NotificationType_Type;
};

export type NotificationType_Type = {
    id: number;
    name: string;
    description: string;
};

const getAllData = async () => {
    const { data } = await updsApi<NotificationUserType[]>(`/notification`);
    return data;
};

const markAsRead = async (id: number) => {
    await updsApi.post<NotificationUserType[]>(
        `/notification/mark-as-read/${id}`
    );
};

export default {
    getAllData,
    markAsRead,
};
