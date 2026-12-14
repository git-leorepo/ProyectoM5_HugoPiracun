import { createContext } from "react";
import type { CartContextType } from "./CartContext.types";

/*
Este archivo crea el contenedor global del estado del carrito de compras en React usando TypeScript. Su función principal es permitir que cualquier componente de tu aplicación acceda al carrito sin necesidad de pasar props manualmente de padre a hijo (prop drilling).

El código tiene tres partes clave:

createContext: Crea el canal de comunicación global. Cualquier componente envuelto dentro de un <CartContext.Provider> podrá leer o modificar los datos del carrito (productos agregados, cantidades, total, funciones para añadir o eliminar, etc.).

<CartContextType undefined |>: Le indica a TypeScript exactamente qué estructura tendrán los datos cuando el carrito esté activo (CartContextType), pero también acepta que inicialmente no tenga datos (undefined).

(undefined): Establece el valor por defecto antes de que el componente Provider se monte e inyecte el estado real y las funciones del carrito.
*/



export const CartContext = createContext <CartContextType | undefined> (
    undefined
)