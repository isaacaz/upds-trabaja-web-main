import { Link, LinkProps } from "react-router-dom";
import { useAuth } from "../hooks";

import { useLayoutPage } from "../store/useLayoutPage";
import { memo } from "react";

type Props = LinkProps & {
    auth?: boolean;
};

const ProtectedLink: React.FC<Props> = ({ auth, to, children, ...props }) => {
    const { status } = useAuth();

    const { toggleAuthModal } = useLayoutPage();

    return (
        <>
            <Link
                {...props}
                to={to}
                onClick={(e) => {
                    if (auth && status != "autenticado") {
                        e.preventDefault();
                        toggleAuthModal(true);
                        return;
                    }
                }}
            >
                {children}
            </Link>
        </>
    );
};
export default ProtectedLink;
