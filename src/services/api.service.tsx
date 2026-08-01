import axios from "axios";
import type { ICar } from "../models/ICar";

const axiosInstance = axios.create({
    baseURL: "http://bigbird.space/carsAPI/v1",
    headers: {
        "Content-Type": "application/json"
    }
});

export const getCars = async (): Promise<ICar[]> => {
    const response = await axiosInstance.get<ICar[]>("/cars");
    return response.data;
};

export const addCar = async (car: ICar): Promise<void> => {
    await axiosInstance.post("/cars", car);
};