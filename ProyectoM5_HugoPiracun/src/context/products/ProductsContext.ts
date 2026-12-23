//Context
import { createContext } from "react";
import type { ProductsContextType } from "./ProductContext.types";

export const ProductsContext = createContext<ProductsContextType> ({
    products: [],
    isLoading: true,
    error: "",
});

