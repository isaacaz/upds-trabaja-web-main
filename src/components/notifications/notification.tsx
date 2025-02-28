"use client";
import { Search } from "lucide-react";
import { MailList } from "@/components/notifications/notification-list";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TooltipProvider } from "@/components/ui/tooltip";
import { InputText } from "..";
import { NotificationUserType } from "@/services/notification-service";

interface Props {
    notifications: NotificationUserType[];
}

export function Notification({ notifications }: Props) {
    return (
        <TooltipProvider delayDuration={0}>
            <Tabs defaultValue="all" className="space-y-4">
                <h1 className="text-xl font-bold">Notificaciones</h1>

                <TabsList className="ml-auto flex justify-between">
                    <TabsTrigger
                        value="all"
                        className="text-zinc-600 dark:text-zinc-200 w-full"
                    >
                        Todas
                    </TabsTrigger>
                    <TabsTrigger
                        value="unread"
                        className="text-zinc-600 dark:text-zinc-200 w-full"
                    >
                        Sin Leer
                    </TabsTrigger>
                </TabsList>

                <Separator />

                <div className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                    <form>
                        <InputText
                            placeholder="Buscar"
                            floatLabel={false}
                            className="w-full"
                            icon={<Search size={20} />}
                        />
                    </form>
                </div>

                <TabsContent value="all" className="m-0">
                    <MailList items={notifications} />
                </TabsContent>
                <TabsContent value="unread" className="m-0">
                    <MailList
                        items={notifications.filter((item) => !item.seen)}
                    />
                </TabsContent>
            </Tabs>

            {/* <NotificationDisplay
                mail={notifications.find((item) => item.id === 3) || null}
            /> */}
        </TooltipProvider>
    );
}
