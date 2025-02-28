import { DropDown } from "@/components/ui/CustomInput/";
import { UserType } from "../../types";
import { useState } from "react";
import { states, userStates } from "@/data/user-states";
import { Tag } from "primereact/tag";
import { useUsers } from "../../hooks/use-users";
import { DropdownChangeEvent } from "primereact/dropdown";
import { useUserUpdateState } from "../../hooks/users/use-update-state";

type Props = {
    user: UserType;
};

type OptionStateType = {
    label: string;
    value: keyof typeof userStates;
};
const UpdateStateUser: React.FC<Props> = (props) => {
    const { user } = props;

    const [value, setValue] = useState(user.estado);

    const { updateUserUpdateMutation } = useUserUpdateState({
        invalidateKeysOnSuccess: [["users"], ["empresas"]],
    });

    const itemTemplate = (x: OptionStateType) => {
        return (
            <Tag
                className=""
                value={x?.label ?? "N/A"}
                severity={userStates[x?.value ?? ""].severity}
            />
        );
    };

    const valueTemplate = (x: OptionStateType) => {
        return (
            <Tag
                className="w-full"
                value={x?.label ?? "N/A"}
                severity={userStates[x?.value ?? ""].severity}
            />
        );
    };

    const onChange = async (e: DropdownChangeEvent) => {
        const prevValue = value;
        setValue(e.value);
        try {
            const data = {
                ...user,
                estado: e.value,
            };
            await updateUserUpdateMutation.mutateAsync({ id: user.id, data });
        } catch (e: any) {
            setValue(prevValue);
        }
    };
    return (
        <DropDown
            value={user.estado ?? null}
            options={states}
            onChange={onChange}
            itemTemplate={itemTemplate}
            valueTemplate={valueTemplate}
            placeholder="Selecciona un estado"
            className="w-full max-w-[15rem]"
        />
    );
};
export default UpdateStateUser;
