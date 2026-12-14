import { useContext } from "react";
import { CartContext } from "./CartContext";


export const useCart = () => {
    //1. Obtenemos el contexto:
    const context = useContext(CartContext);
    //2. Guardian
    if(!context){
        throw new Error("useCart debe usarse dentro de cart provider");
    }
    //3. Retornamos el contexto:
    return context;
}