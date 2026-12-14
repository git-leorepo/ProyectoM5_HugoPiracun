import type { Product } from "./product.types";

//Contrato del CartItem, trae las mismas propiedades del producto mas la cantidad
//CartItem = Product + Quantity
export interface cartItem {
    product: Product;  
    quantity: number; 
}