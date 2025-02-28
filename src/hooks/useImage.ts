import { useQuery } from "@tanstack/react-query";

async function fetchImage(url: string) {
    try {
        const response = await fetch(url, {
            headers: {
                "Access-Control-Allow-Origin": "*",
            },
        });

        if (!response.ok) {
            throw new Error(
                `Image fetch failed with status: ${response.status}`
            );
        }

        const blob = await response.blob();
        const imageObjectURL = URL.createObjectURL(blob);
        return imageObjectURL;
    } catch (error) {
        console.error("Error fetching image:", error);
    }
}

function useImage(url: string) {
    const imageQuery = useQuery({
        queryKey: ["image", url],
        queryFn: () => fetchImage(url),
    });

    return imageQuery.data;
}

export default useImage;
