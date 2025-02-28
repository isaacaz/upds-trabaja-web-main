import CuentaForm from "@/components/forms/Cuenta.form";
import PerfilForm from "@/components/forms/Perfil.Form";
import { TabPanel, TabView } from "primereact/tabview";
import {
    FaAddressCard,
    FaInfoCircle,
    FaShieldAlt,
    FaUser,
} from "react-icons/fa";
import FormBussinesInfo from "./components/form-bussines-info";
import FullDetailInfoBussines from "./components/full-detail-profile";

const ProfileTabs = () => {
    return (
        <TabView>
            <TabPanel header="Perfil" leftIcon={<FaUser className="mr-2" />}>
                <FullDetailInfoBussines />
            </TabPanel>

            <TabPanel
                header="Datos Personales"
                leftIcon={<FaAddressCard className="mr-2" />}
                contentClassName="p-5"
            >
                <FormBussinesInfo />
            </TabPanel>

            <TabPanel
                header="Información General"
                leftIcon={<FaInfoCircle className="mr-2" />}
                contentClassName="p-5"
            >
                <PerfilForm />
            </TabPanel>

            <TabPanel
                header="Seguridad"
                leftIcon={<FaShieldAlt className="mr-2" />}
                contentClassName="p-5"
            >
                <CuentaForm />
            </TabPanel>
        </TabView>
    );
};
export default ProfileTabs;
