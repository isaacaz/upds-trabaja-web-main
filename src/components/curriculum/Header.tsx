import { getUrlImage } from "@/helpers/getUrlImage";
import DefaultAvatar from "@/assets/images/default-avatar.png";
import useImage from "@/hooks/useImage";
type Props = {
    name: string;
    title: string;
    location: string;
    email: string;
    phone: string;
    photo?: string;
};

const Header: React.FC<Props> = (props) => {
    const { name, title, location, email, phone, photo } = props;

    const printInfo = [email, phone].filter(Boolean).join(" • ");

    const imagen = useImage(getUrlImage(photo));

    return (
        <div className="flex items-center justify-between gap-10">
            <div className="flex-1 space-y-1.5">
                <h1 className="text-2xl font-bold">{name}</h1>

                <p className=" text-pretty text-sm ">{title}</p>

                <p className="max-w-md items-center text-pretty text-xs ">
                    <a className="inline-flex gap-x-1.5 align-baseline leading-none hover:underline">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={24}
                            height={24}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-globe size-3"
                        >
                            <circle cx={12} cy={12} r={10} />
                            <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                            <path d="M2 12h20" />
                        </svg>
                        {location}
                    </a>
                </p>

                <div className=" flex-col gap-x-1 text-sm  ">
                    <p>{printInfo}</p>
                </div>
            </div>

            <span className="relative flex shrink-0 overflow-hidden rounded-xl size-32">
                <img
                    className="aspect-square h-full w-full"
                    alt="Bartosz Jarocki"
                    src={imagen || DefaultAvatar}
                />
            </span>
        </div>
    );
};

export default Header;
