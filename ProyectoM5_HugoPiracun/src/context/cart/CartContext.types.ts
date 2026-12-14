import type { cartItem } from "../../types/cartItem.types";
import type { Product } from "../../types/product.types";


export interface CartContextType {

    //*ESTADOS
    items: cartItem[];

    //*ESTADO DERIVADO
    totalItems: number;
    totalPrice: number;

    //*FUNCIONES
    addToCart: (product: Product)=>void;
    decrementQuantity: (id: string) =>void;
    removeFromCart: (id: string) =>void;
    clearCart: () => void;
}