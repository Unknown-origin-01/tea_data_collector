import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api"
});

export async function uploadSample(blob, metadata) {

    const formData = new FormData();

    // Image
    formData.append("image", blob, "sample.png");

    // Metadata
    Object.entries(metadata).forEach(([key, value]) => {
        formData.append(key, value);
    });

    return api.post("/samples", formData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    });
}

export async function getSamples() {
    const response = await api.get("/samples");
    return response.data;
}

export async function getSample(id) {
    const response = await api.get(`/samples/${id}`);
    return response.data;
}

export async function deleteSample(id) {
    const response = await api.delete(`/samples/${id}`);
    return response.data;
}