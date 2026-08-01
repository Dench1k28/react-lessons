import {useEffect, useState} from "react";
import {getCars} from "../services/api.service.tsx";
import type {ICar} from "../models/ICar.ts";

export const CarsPage = () =>{

    const [cars, setCars] = useState<ICar[]>([]);
    useEffect(()=>{
       getCars().then((cars)=>{
           setCars(cars);
       })
    },[])

    return (
        <>
            {cars.map((car) => (
                <div
                    key={car.id}
                    style={{
                        border: "1px solid gray",
                        padding: "10px",
                        marginBottom: "10px",
                        background: "white"
                    }}
                >
                    <h3>{car.brand}</h3>

                    <p>ID: {car.id}</p>

                    <p>Price: {car.price}$</p>

                    <p>Year: {car.year}</p>
                </div>
            ))}
        </>
    );
}