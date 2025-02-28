import AvatarForm from "@/components/forms/Avatar.form";
import ProfileTabs from "./profile-tabs";

const ProfileStudent = () => {
    return (
        <>
            <div className="grid grid-cols-1 px-4 pt-6 xl:grid-cols-3 xl:gap-4 dark:bg-gray-900">
                <div className="mb-4 col-span-full xl:mb-2">
                    <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl dark:text-white">
                        Ajustes
                    </h1>
                </div>

                <div className="col-span-full xl:col-auto">
                    <AvatarForm />
                </div>

                <div className="col-span-2 flex flex-col gap-4">
                    <ProfileTabs />
                </div>
            </div>
        </>
    );
};
export default ProfileStudent;
