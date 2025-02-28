import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import updsApi from "../../../api/updsApi";

function TestForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    const onSubmit = async (data: any) => {
        try {
            const formData = new FormData();
            formData.append("name", data.name);
            formData.append("description", data.description);
            formData.append("foto", data.foto[0]);

            console.log("🚀 ~ onSubmit ~ data:", data);
            console.log(
                "🚀 ~ onSubmit ~ formData:",
                Object.fromEntries(formData.entries())
            );

            await updsApi.post("/test", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            reset();
        } catch (error) {
            console.error("Error al enviar datos:", error);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)} >
                <label>
                    Name:
                    <input
                        type="text"
                        {...register("name", {
                            required: true,
                            maxLength: 500,
                        })}
                    />
                    {errors.Name && <p>This field is required</p>}
                </label>
                <br />
                <label>
                    Description:
                    <textarea
                        {...register("description", {
                            required: true,
                            maxLength: 5000,
                        })}
                    />
                    {errors.Description && <p>This field is required</p>}
                </label>
                <br />
                <label>
                    Foto:
                    <input type="file" {...register("foto")} />
                </label>
                <br />
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default TestForm;
