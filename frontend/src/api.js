
const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";
export async function getMissingPersons() {
    try {
        const response = await fetch(
            `${API_URL}/missing-persons/`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch missing persons");
        }

        return await response.json();

    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
}

export async function submitMissingPerson(formData) {
    try {
        const response = await fetch(
            `${API_URL}/missing-persons/`,
            {
                method: "POST",
                body: formData,
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(JSON.stringify(data));
        }

        return data;

    } catch (error) {
        console.error("Submission Error:", error);
        throw error;
    }
}
export async function submitSighting(sightingData) {
    try {
        const response = await fetch(
            `${API_URL}/sightings/`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(sightingData),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(JSON.stringify(data));
        }

        return data;

    } catch (error) {
        console.error("Sighting Submission Error:", error);
        throw error;
    }
}