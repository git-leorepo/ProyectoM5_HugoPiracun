import { useMemo, useState, type ReactNode } from "react";
import type { cartItem } from "../../types/cartItem.types";
import { CartContext } from "./CartContext";
import type { Product } from "../../types/product.types";


// es una funcion, componente de react , due;o del estado
export const CartProvider = ({ children }: { children: ReactNode }) => {
    //*1. Estado
    const [items, setItems] = useState<cartItem[]>([]);

    //*2. Estados derivados
    const totalItems = items.reduce((total, item) => total + item.quantity, 0)
    const totalPrice = Math.round(
        items.reduce(
            (total, item) =>
                total + item.product.price * item.quantity, 0
        ) * 100,
    ) / 100


    //*3. Acciones (Logica que modifica los estados)

    const addToCart = (product: Product) => {
        setItems((prev) => {
            const existingItem = prev.find(
                (item) => item.product.id === product.id,
            );

            //*El producto ya esta en el carrito?
            if (existingItem) {
                return prev.map((item) =>
                    item.product.id === product.id ? { ...item, quantity: item.quantity + 1 }
                        : item,
                );
            }
            return [...prev, { product, quantity: 1 }]
        });
    };

    const decrementQuantity = (id: string) => {
        setItems((prev) => prev.map((item) => item.product.id === id ? { ...item, quantity: item.quantity - 1 } : item,)
            .filter((item) => item.quantity > 0),
        );
    };

    const removeFromCart = (id: string) => {
        setItems((prev) => prev.filter((item) => item.product.id !== id),);
    };

    const clearCart = () => setItems([])

    //*4. use memo para renderizar solo lo que cambia
    const value = useMemo(() => {
        return {
            //*Estado
            items,
            //*Estados derivados
            totalItems,
            totalPrice,
            //*Acciones modifican el estado
            addToCart,
            decrementQuantity,
            removeFromCart,
            clearCart,
        };
    }, [items]);

    return (
        <CartContext.Provider value={value} >
            {children}
        </CartContext.Provider>
    );
};

