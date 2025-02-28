import updsApi from "@/api/updsApi";

const uploadFIle = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    const headers = {
        "Content-Type": "multipart/form-data",
    };

    const { data } = await updsApi.post<string>("/file/upload", formData, {
        headers,
    });
    return data;
};

export default {
    uploadFIle,
};
