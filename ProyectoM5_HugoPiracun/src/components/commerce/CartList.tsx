import { useCart } from "../../context/cart/useCart"
import type { cartItem } from "../../types/cartItem.types"
import "../../styles/CartList.css"

export function CartList() {
    const { items, addToCart, removeFromCart, clearCart, decrementQuantity, totalItems, totalPrice } = useCart();

    return (
        <>
            <section>
                <h1>Carrito de compras</h1>

                {items.length === 0 ? (
                    <p className="emptyMessage">
                        No hay productos aun
                    </p>
                ) : (
                    <>
                        <div>
                            {
                                items.map((item: cartItem) => (
                                    <article key={item.product.id} className="cartItem">
                                        <img src={item.product.image} alt="" />
                                        <span>
                                            {item.product.name} - Cantidad:{" "}
                                            {item.quantity}
                                        </span>
                                        <div>
                                            <button onClick={() => { addToCart(item.product) }}>⬆️</button>
                                            <button onClick={() => { decrementQuantity(item.product.id) }}>⬇️</button>
                                            <button onClick={() => { removeFromCart(item.product.id) }}>Quitar</button>
                                        </div>
                                    </article>
                                ))}
                        </div>

                        <article className="cartItem">
                            <span>Productos en carrito {totalItems} Total: ${totalPrice}</span>
                            <button onClick={clearCart}>
                                🛒 Vaciar carrito
                            </button>
                        </article>
                    </>
                )}
            </section>
        </>
    );
}
