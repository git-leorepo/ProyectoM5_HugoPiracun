//Provider

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ProductsContext } from "./ProductsContext";
import { getProducts } from "../../services/products.service";
import type { Product } from "../../types/product.types";


export const ProductsProvider = ({ children }: { children: ReactNode }) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect (()=>{
        const fetchProducts = async ()=>{
            try {
                const data = await getProducts();
                setProducts(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Error al obtener los productos");
            }finally{
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const value = useMemo(
        ()=> ({products, isLoading, error}), [products, isLoading, error],
    );

    return (
        <ProductsContext.Provider value={value}>
            {children}
        </ProductsContext.Provider>
    );
};

