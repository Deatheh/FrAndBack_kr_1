import axios from "axios";
const apiClient = axios.create({
    baseURL: "http://localhost:3000/api",
    headers: {
        "Content-Type": "application/json",
        "accept": "application/json",
    }
});
export const api = {
    createPie: async (pie) => {
        let response = await apiClient.post("/pies", pie);
        return response.data;
    },
    getPies: async () => {
        let response = await apiClient.get("/pies");
        return response.data;
    },
    getPieById: async (id) => {
        let response = await apiClient.get(`/pies/${id}`);
        return response.data;
    },
    updatePie: async (id, pie) => {
        let response = await apiClient.patch(`/pies/${id}`, pie);
        return response.data;
    },
    deletePie: async (id) => {
        let response = await apiClient.delete(`/pies/${id}`);
        return response.data;
    }
}