import { useCart } from '../context/cart/useCart';
import { useProducts } from '../context/products/useProducts';
import '../styles/ProductList.css';
import type { Product } from '../types/product.types';

/* const products: Product[] = [
    {
        id: "1",
        name: "MacBook Air 15\" M3 (16GB / 512GB)",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
        description: "Laptop ultraligera con chip Apple M3, pantalla Liquid Retina de 15 pulgadas, hasta 18 horas de batería y diseño silencioso sin ventilador.",
        price: 1299,
        stock: 0,
        categoryId: "notebooks"
    },
    {
        id: "2",
        name: "Lenovo ThinkPad X1 Carbon Gen 12",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
        description: "Laptop empresarial con chasis de fibra de carbono, procesador Intel Core Ultra, pantalla de 14 pulgadas y teclado ergonómico de alta precisión.",
        price: 1549,
        stock: 8,
        categoryId: "notebooks"
    },
    {
        id: "3",
        name: "ASUS ROG Zephyrus G14 (RTX 4060)",
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80",
        description: "Laptop compacta de alto rendimiento con pantalla OLED de 14 pulgadas a 120 Hz, GPU NVIDIA GeForce RTX 4060 y chasis de aluminio.",
        price: 1499,
        stock: 6,
        categoryId: "notebooks"
    },
] */


export function ProductList() {

    //Llamo al contexto useCart
    const { addToCart } = useCart();
    //trae los productos directamente desde firestore
    const { products } = useProducts();

    return (
        <section>
            <h1>Nuestros Productos</h1>
            <div className="productGrid">
                {products.map((product) => (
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
                )}
            </div>
        </section>
    )
}