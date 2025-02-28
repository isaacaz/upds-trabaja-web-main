import { cn } from "@/lib/utils";
import { Loader } from "lucide-react";

export const Spinner = () => {
    return (
        <Loader className={cn("my-28 h-16 w-16 animate-spin text-white/60")} />
    );
};
