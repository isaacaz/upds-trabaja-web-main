import CuentaForm from "@/components/forms/Cuenta.form";
import DatosPersonalesForm from "@/components/forms/DatosPersonales.form";
import PerfilForm from "@/components/forms/Perfil.Form";
import FullDetailProfile from "@/components/profile/full-detail-profile";
import { TabPanel, TabView } from "primereact/tabview";
import {
    FaAddressCard,
    FaInfoCircle,
    FaShieldAlt,
    FaUser,
} from "react-icons/fa";

const ProfileTabs = () => {
    return (
        <TabView>
            <TabPanel header="Perfil" leftIcon={<FaUser className="mr-2" />}>
                <FullDetailProfile />
            </TabPanel>

            <TabPanel
                header="Datos Personales"
                leftIcon={<FaAddressCard className="mr-2" />}
                contentClassName="p-5"
            >
                <DatosPersonalesForm />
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
