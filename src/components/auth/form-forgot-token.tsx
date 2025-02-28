// import React, { useState } from "react";
// import { useForm, Controller } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";
// // import "./TokenInput.css"; // Ajustar o eliminar si usas Tailwind

// interface PassTokenFormProps {
//     setStep: (step: number) => void;
//     email: string;
// }

// const passTokenFormSchema = z.object({
//     token: z
//         .string()
//         .length(6, { message: "El token debe tener exactamente 6 caracteres" }),
// });

// export type PassTokenForm = z.infer<typeof passTokenFormSchema>;

// export const PassTokenForm: React.FC<PassTokenFormProps> = ({
//     setStep,
//     email,
// }) => {
//     const {
//         handleSubmit,
//         control,
//         setValue,
//         getValues,
//         formState: { errors },
//     } = useForm({
//         resolver: zodResolver(passTokenFormSchema),
//     });

//     const onSubmit = (data: any) => {
//         console.log("Email para el token: ", email);
//         console.log("Token?:", data);
//     };

//     const handleChange = (e: any, index: number) => {
//         const value = e.target.value;
//         if (/^[0-9a-zA-Z]{0,1}$/.test(value)) {
//             const currentToken = getValues("token") || "";
//             const newToken = currentToken.split("");
//             newToken[index] = value;
//             setValue("token", newToken.join(""));
//         }
//     };

//     return (
//         <form onSubmit={handleSubmit(onSubmit)}>
//             <Controller
//                 name="token"
//                 control={control}
//                 defaultValue=""
//                 render={({ field }) => (
//                     <div className="flex justify-center items-center space-x-2">
//                         {Array.from({ length: 6 }).map((_, index) => (
//                             <input
//                                 key={index}
//                                 type="text"
//                                 maxLength={1}
//                                 value={field.value[index] || ""}
//                                 onChange={(e) => handleChange(e, index)}
//                                 className="w-10 h-10 text-center text-xl border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
//                             />
//                         ))}
//                     </div>
//                 )}
//             />
//             {/* {errors.token && (
//                 <span style={{ color: "red" }}>{errors.token.message}</span>
//             )} */}
//             <button type="submit">Enviar</button>
//         </form>
//     );
// };

// // export default TokenInput;
