import {useForm} from "react-hook-form";
import type {ICar} from "../models/ICar.ts";
import {addCar} from "../services/api.service.tsx";
import {carValidator} from "../validator/carValidator.ts";
import {joiResolver} from "@hookform/resolvers/joi";

export const CreateCarPage = () =>{

    const {register, handleSubmit, reset, formState: { errors }} = useForm<ICar>({
        mode: "all",
        resolver: joiResolver(carValidator)
    });

    const createHandler = async (data: ICar) => {
        await addCar(data);
        reset();
    }

   return(
        <>
            <form onSubmit={handleSubmit(createHandler)}>

               <div>
                   <input type="text" placeholder="Brand"{...register("brand")}/>
                   <div>{errors.brand?.message}</div>
               </div>
                <div>
                    <input type="number" placeholder="Price"{...register("price", { valueAsNumber: true })}/>
                    <div>{errors.price?.message}</div>
                </div>
                <div>
                    <input type="number" placeholder="Year"{...register("year", { valueAsNumber: true })}/>
                    <div>{errors.year?.message}</div>
                </div>
                <button type="submit">Save Car</button>

            </form>

        </>
    )
}