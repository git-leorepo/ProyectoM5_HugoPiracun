import { useContext } from "react";
import { ProductsContext } from "./ProductsContext";

//Custom Hook
export const useProducts = () => {
    const context = useContext(ProductsContext);
    if(!context){
        throw new Error("useProducts debe usarse dento de providers");
    }
    return context;
}