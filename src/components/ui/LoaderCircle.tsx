import { Loader, LoaderIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export const Spinner = () => {
    return (
        <LoaderIcon
            className={cn("my-28 h-16 w-16 animate-spin text-white/60")}
        />
    );
};
