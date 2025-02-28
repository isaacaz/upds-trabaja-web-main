import { Button, ButtonProps } from "primereact/button";
import { FaAngleLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

type Props = {
    to?: string;
} & ButtonProps;

const BackButton: React.FC<Props> = (props) => {
    const navigate = useNavigate();

    return (
        <Button
            onClick={() => {
                if (props.to) {
                    navigate(props.to);
                } else {
                    navigate(-1);
                }
            }}
            className="text-xl"
            text
            {...props}
        >
            <FaAngleLeft size={20} /> Regresar
        </Button>
    );
};
export default BackButton;
