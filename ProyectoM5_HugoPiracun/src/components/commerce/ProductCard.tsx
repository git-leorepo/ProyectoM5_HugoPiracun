import { useCart } from "../../context/cart/useCart";
import type { Product } from "../../types/product.types";


interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { addToCart } = useCart();

    return (
        
            <article key={product.id}>
                <img
                    src={product.image}
                    alt={product.name}
                    width="200"
                    loading="lazy"
                />
                <button onClick={() => addToCart(product)}>
                    Agregar al carrito
                </button>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <p>Precio: ${product.price}</p>
                <p>Stock: {product.stock}</p>
            </article>
    )
};
