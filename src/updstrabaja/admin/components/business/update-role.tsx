import React from "react";
import { UserType } from "../../types";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface UpdateUserRoleProps {
    user: UserType;
}

export const UpdateRoleUser: React.FC<UpdateUserRoleProps> = ({ user }) => {
    return (
        <>
            {user.tipoUsuario == "ADMINISTRADOR" ? (
                <div key={user.id} className="flex items-center justify-center">
                    <Select>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder={user.tipoUsuario} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="light">Light</SelectItem>
                            <SelectItem value="dark">Dark</SelectItem>
                            <SelectItem value="system">System</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            ) : (
                <p>{user.tipoUsuario}</p>
            )}
        </>
    );
};
