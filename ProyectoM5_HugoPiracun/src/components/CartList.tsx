import { useCart } from "../context/cart/useCart"

export function CartList() {
    const { items, addToCart, removeFromCart, clearCart, decrementQuantity } = useCart();

    return (
        <>
            <section>
                <h1>🛒 Carrito de compras</h1>

                {items.length === 0 ? (
                    <p className="emptyMessage">
                        No hay productos aun
                    </p>
                ) : (
                    <>
                        <div>
                            {
                                items.map((item: any) => (
                                    <article key={item.product.id} className="cartItem">
                                        <span>
                                            {item.product.name} - Cantidad:{" "}
                                            {item.quantity}
                                        </span>
                                        <div>
                                            <button onClick={() => { addToCart(item.product)}}>⬆️</button>
                                            <button onClick={() => { decrementQuantity(item.product.id) }}>⬇️</button>
                                            <button onClick={() => { removeFromCart(item.product.id) }}>Quitar</button>
                                        </div>
                                    </article>
                                ))}
                        </div>

                        <article className="cartItem">
                            <span>Productos en carrito: -- -Total: $--</span>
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
