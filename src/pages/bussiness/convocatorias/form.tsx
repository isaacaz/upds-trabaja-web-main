import { Button } from "primereact/button";
import { TabPanel, TabView } from "primereact/tabview";
import { useState } from "react";
import CustomInputText, {
    CustomInputDropDown,
    CustomInputMultiSelect,
    CustomInputTextArea,
} from "../../../components/CustomInputText";
import { Controller, useForm } from "react-hook-form";
import { InputSwitch } from "primereact/inputswitch";
import { IExperienciaLaboral } from "../../../types/curriculum/experienciaLaboral";
import { FaArrowLeft, FaArrowRight, FaCheck } from "react-icons/fa";
import { IHabilidad } from "../../../types/curriculum/habilidad";
import { Calendar } from "primereact/calendar";
import { useCurriculums } from "../../../hooks/useCurriculums";
import { IConvocatoria } from "../../../types/convocatoria/convocatoria";
import { useCategorias } from "../../../hooks/useCategorias";
import { contratos } from "../../../data/contratos";
import { rangoSueldos } from "../../../data/rangoSueldos";
import { aniosExperiencia } from "../../../data/aniosExperiencia";
import { periodos } from "../../../data/periodos";

const FormCurriculum = () => {
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const [
        activeAccordionExperienciaLaboral,
        setActiveAccordionExperienciaLaboral,
    ] = useState<number | number[]>(0);

    const [activeAccordionHabilidad, setActiveAccordionHabilidad] = useState<
        number | number[]
    >(0);

    const { curriculumCreateMutation } = useCurriculums({
        params: {},
    });

    const { categoriasQuery } = useCategorias({
        params: {},
    });
    const { control, handleSubmit } = useForm<IConvocatoria>({
        mode: "onChange",
    });

    /*   const validateValuesFormExperiencia = async () => {
    const promiseValidation = fieldsExperiencia.map(async (item, index) => {
      const fieldValidation: any = Object.keys(initialExperienciaLaboral).map(
        (field) => `experienciaLaboral.${index}.${field}`
      );
      return await trigger(fieldValidation);
    });

    const result = await Promise.all(promiseValidation);
    result.some((x, index) => {
      if (!x) {
        setActiveAccordionExperienciaLaboral(index);
      }

      return !x;
    });
    return !result.includes(false);
  };
  const validateValuesFormHabilidad = async () => {
    const promiseValidation = fieldsHabilidades.map(async (item, index) => {
      const fieldValidation: any = Object.keys(initialHabilidad).map(
        (field) => `habilidades.${index}.${field}`
      );
      return await trigger(fieldValidation);
    });

    const result = await Promise.all(promiseValidation);
    result.some((x, index) => {
      if (!x) {
        setActiveAccordionHabilidad(index);
      }

      return !x;
    });
    return !result.includes(false);
  }; */

    /*   const handleNewExperiencia = async () => {
    const isValid = await validateValuesFormExperiencia();
    if (isValid) {
      setActiveAccordionExperienciaLaboral(fieldsExperiencia.length);
      appendExperiencia(initialExperienciaLaboral);
    } else {
      toast.error("Por favor verifica que todos los campos sean validos");
    }
  };

  const handleNewHabilidad = async () => {
    const isValid = await validateValuesFormHabilidad();
    if (isValid) {
      setActiveAccordionHabilidad(fieldsHabilidades.length);
      appendHabilidades(initialHabilidad);
    } else {
      toast.error("Por favor verifica que todos los campos sean validos");
    }
  }; */
    const onSubmit = (data: IConvocatoria) => {
        console.log(data);
    };
    const [modalEditDatosPersonales, setModalEditDatosPersonales] =
        useState(false);

    const toggleModal = () =>
        setModalEditDatosPersonales(!modalEditDatosPersonales);

    // Importa los componentes necesarios de tu librería/framework

    console.log(categoriasQuery.data);

    console.log("titulo2");

    const FormInformacionGeneral = () => {
        return (
            <div className="p-fluid mt-5">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 space-y-1">
                    <div className="lg:col-span-2">
                        <Controller
                            name="titulo"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value ?? ""}
                                    label="Título del empleo"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name={`contrato`}
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputDropDown
                                    {...field}
                                    label="Contrato"
                                    options={contratos}
                                    placeholder="Contrato...."
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="rangoSueldos"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputDropDown
                                    {...field}
                                    label="Rango de sueldo"
                                    options={rangoSueldos}
                                    placeholder="Selecciona un rango de sueldos...."
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className=" md:col-span-2">
                        <Controller
                            name={`experienciaMinima`}
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            defaultValue={0}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputDropDown
                                    {...field}
                                    label="Experiencia Mínima"
                                    options={aniosExperiencia}
                                    placeholder="Selecciona la experiencia mínima...."
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1 md:col-span-2 ">
                        <Controller
                            name={`periodo`}
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputDropDown
                                    {...field}
                                    label="Periodo"
                                    options={periodos}
                                    placeholder="Selecciona el periodo...."
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="lg:col-span-4">
                        <Controller
                            name="categorias"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputMultiSelect
                                    {...field}
                                    value={field.value}
                                    disabled={categoriasQuery.isLoading}
                                    filter
                                    showClear
                                    showSelectAll={false}
                                    display="chip"
                                    optionLabel="nombre"
                                    optionValue="id"
                                    options={categoriasQuery.data}
                                    label="Categorías"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="lg:col-span-4">
                        <Controller
                            name="descripcion"
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                                minLength: {
                                    value: 10,
                                    message:
                                        "La descripción debe tener al menos 10 caracteres",
                                },
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputTextArea
                                    {...field}
                                    value={field.value || ""}
                                    rows={5}
                                    className="max-h-[20rem]"
                                    autoResize
                                    label="Descripción del empleo"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1 lg:col-span-2">
                        <Controller
                            name="pais"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value || ""}
                                    label="País"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="ciudad"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Departamento"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="estadoRegion"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Ciudad"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="fechaExpiracion"
                            control={control}
                            rules={{ required: "El campo es requerido" }}
                            render={({ field, fieldState: { error } }) => (
                                <Calendar
                                    {...field}
                                    value={field.value}
                                    // label="Fecha de Expiración"
                                    // error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="lg:col-span-2">
                        <Controller
                            name="correoEnvioPostulaciones"
                            control={control}
                            rules={{
                                required: "El campo es requerido",
                                pattern: /^\S+@\S+$/i,
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <CustomInputText
                                    {...field}
                                    value={field.value || ""}
                                    label="Correo para envío de postulaciones"
                                    error={error?.message}
                                />
                            )}
                        />
                    </div>

                    <div className="col-span-1">
                        <Controller
                            name="teletrabajo"
                            control={control}
                            defaultValue={false}
                            render={({ field }) => (
                                <div className="flex flex-col items-center">
                                    <label htmlFor="">Teletrabajo</label>
                                    <InputSwitch
                                        inputId={field.name}
                                        checked={field.value}
                                        inputRef={field.ref}
                                        onChange={(e) =>
                                            field.onChange(e.value)
                                        }
                                    />
                                </div>
                            )}
                        />
                    </div>
                </div>

                <div className="flex justify-between mt-5">
                    <div></div>
                    {/*  <Button
            text
            className="w-fit flex gap-1 items-center"
            onClick={() => setActiveIndex((index) => index - 1)}
          >
            <FaArrowLeft />
            Anterior
          </Button> */}

                    <Button
                        text
                        type="button"
                        className="w-fit flex gap-1 items-center"
                        onClick={() => setActiveIndex((index) => index + 1)}
                    >
                        Siguiente <FaArrowRight />
                    </Button>
                </div>
            </div>
        );
    };

    return (
        <>
            {/*   <Dialog
        visible={modalEditDatosPersonales}
        onHide={toggleModal}
        className="w-full max-w-6xl"
      >
        <FormInfoUser />
      </Dialog> */}

            <form onSubmit={handleSubmit(onSubmit)}>
                <TabView
                    className="max-w-6xl mx-auto shadow"
                    activeIndex={activeIndex}
                    onTabChange={(e) => setActiveIndex(e.index)}
                >
                    <TabPanel
                        header="Datos Personales"
                        disabled
                        pt={{
                            header(options) {
                                return {
                                    className: options?.props.disabled
                                        ? " !opacity-100"
                                        : "",
                                };
                            },
                        }}
                    >
                        <FormInformacionGeneral />
                    </TabPanel>

                    <TabPanel
                        header="Información"
                        disabled
                        pt={{
                            header(options) {
                                return {
                                    className: options?.props.disabled
                                        ? " !opacity-100"
                                        : "",
                                };
                            },
                        }}
                    >
                        {/*   <FormDetallesUbicacion /> */}
                    </TabPanel>
                </TabView>
            </form>
        </>
    );
};
export default FormCurriculum;
