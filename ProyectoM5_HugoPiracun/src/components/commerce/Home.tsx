import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../../context/products/useProducts";
import "../../styles/Home.css";

type Testimonial = {
    name: string;
    role: string;
    quote: string;
    image: string;
};

type Slide =
    | { kind: "product"; id: string; image: string; title: string; text: string }
    | { kind: "testimonial"; id: string; image: string; title: string; text: string; author: string };

const testimonials: Testimonial[] = [
    {
        name: "María G.",
        role: "Estudiante",
        quote: "Compré mi notebook para la facultad y llegó rapidísimo. Excelente precio.",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    },
    {
        name: "Lucas R.",
        role: "Emprendedor",
        quote: "Equipamos la oficina con Barato.com. Buena atención y productos originales.",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
    },
    {
        name: "Sofía P.",
        role: "Diseñadora",
        quote: "La notebook que elegí funciona perfecto para diseño. El proceso de compra fue muy simple.",
        image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",
    },
];

export const Home = () => {
    const { products } = useProducts();
    const [index, setIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const slides: Slide[] = useMemo(() => {
        const productSlides: Slide[] = products.slice(0, 3).map((product) => ({
            kind: "product",
            id: `product-${product.id}`,
            image: product.image,
            title: product.name,
            text: product.description,
        }));

        // Intercala: producto, testimonio, producto, testimonio...
        const mixed: Slide[] = [];
        const max = Math.max(productSlides.length, testimonials.length);

        for (let i = 0; i < max; i++) {
            if (productSlides[i]) mixed.push(productSlides[i]);

            if (testimonials[i]) {
                const t = testimonials[i];
                mixed.push({
                    kind: "testimonial",
                    id: `testimonial-${i}`,
                    image: t.image,
                    title: "Clientes satisfechos",
                    text: `“${t.quote}”`,
                    author: `${t.name} — ${t.role}`,
                });
            }
        }

        return mixed;
    }, [products]);

    // Si cambia la cantidad de slides (ej. cargan productos), evita un índice fuera de rango
    useEffect(() => {
        if (slides.length === 0) {
            setIndex(0);
            return;
        }

        if (index >= slides.length) {
            setIndex(0);
        }
    }, [index, slides.length]);

    // Autoplay (se pausa con el mouse encima)
    useEffect(() => {
        if (isPaused || slides.length <= 1) return;

        const intervalId = window.setInterval(() => {
            setIndex((current) => (current + 1) % slides.length);
        }, 3500);

        return () => window.clearInterval(intervalId);
    }, [isPaused, slides.length]);

    const goTo = (nextIndex: number) => {
        if (slides.length === 0) return;
        const total = slides.length;
        setIndex((nextIndex + total) % total);
    };

    const goPrev = () => goTo(index - 1);
    const goNext = () => goTo(index + 1);

    return (
        <>
            <section className="homeHero">
                <div className="homeHero__copy">
                    <p className="homeHero__eyebrow">Tecnología al mejor precio</p>
                    <h1 className="homeHero__title">Todo lo que necesitás, en un solo lugar</h1>
                    <p className="homeHero__text">
                        Descubrí notebooks seleccionadas para trabajar, estudiar o jugar.
                        Calidad, buen precio y clientes que ya confían en Barato.com.
                    </p>
                    <Link className="homeHero__cta" to="/products">
                        Ver productos
                    </Link>
                </div>

                <div
                    className="carousel"
                    aria-label="Carrusel de productos y clientes satisfechos"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <div className="carousel__viewport">
                        <div
                            className="carousel__track"
                            style={{ transform: `translateX(-${index * 100}%)` }}
                        >
                            {slides.length === 0 ? (
                                <figure className="slide slide--empty">
                                    <div className="slide__empty">
                                        <p>Cargando contenido...</p>
                                    </div>
                                </figure>
                            ) : (
                                slides.map((slide) => (
                                    <figure className="slide" key={slide.id}>
                                        <img src={slide.image} alt={slide.title} loading="lazy" />
                                        <figcaption className="slide__overlay">
                                            <span
                                                className={`slide__badge ${
                                                    slide.kind === "testimonial" ? "slide__badge--accent" : ""
                                                }`}
                                            >
                                                {slide.kind === "product" ? "Producto destacado" : "Cliente satisfecho"}
                                            </span>

                                            {slide.kind === "product" ? (
                                                <>
                                                    <p className="slide__title">{slide.title}</p>
                                                    <p className="slide__text">{slide.text}</p>
                                                </>
                                            ) : (
                                                <>
                                                    <p className="slide__quote">{slide.text}</p>
                                                    <p className="slide__author">{slide.author}</p>
                                                </>
                                            )}
                                        </figcaption>
                                    </figure>
                                ))
                            )}
                        </div>
                    </div>

                {slides.length > 1 && (
                    <>
                        <button
                            type="button"
                            className="carousel__btn carousel__btn--prev"
                            onClick={goPrev}
                            aria-label="Slide anterior"
                        >
                            &#10094;
                        </button>

                        <button
                            type="button"
                            className="carousel__btn carousel__btn--next"
                            onClick={goNext}
                            aria-label="Slide siguiente"
                        >
                            &#10095;
                        </button>

                        <div className="carousel__dots" aria-label="Indicadores del carrusel">
                            {slides.map((slide, slideIndex) => (
                                <button
                                    key={slide.id}
                                    type="button"
                                    className={`carousel__dot ${slideIndex === index ? "is-active" : ""}`}
                                    onClick={() => goTo(slideIndex)}
                                    aria-label={`Ir al slide ${slideIndex + 1}`}
                                    aria-current={slideIndex === index ? "true" : undefined}
                                />
                            ))}
                        </div>
                    </>
                    )}
                </div>
            </section>

            <div className="sectionDivider" aria-hidden="true">
                <span className="sectionDivider__line"></span>
                <span className="sectionDivider__dot"></span>
                <span className="sectionDivider__line"></span>
            </div>
            
            {/* Testimonial */}
            <section className="testimonials">
                <div className="testimonials__inner">
                    <p className="testimonials__eyebrow">Testimonios</p>
                    <h2 className="testimonials__title">Clientes satisfechos</h2>
                    <p className="testimonials__text">
                        Personas que ya compraron en Barato.com y mejoraron su forma de trabajar o estudiar.
                    </p>

                    <div className="testimonials__grid">
                        {testimonials.map((testimonial) => (
                            <article className="testimonialCard" key={testimonial.name}>
                                <img
                                    className="testimonialCard__image"
                                    src={testimonial.image}
                                    alt={`Cliente satisfecho: ${testimonial.name}`}
                                    loading="lazy"
                                />
                                <div className="testimonialCard__body">
                                    <p className="testimonialCard__quote">“{testimonial.quote}”</p>
                                    <p className="testimonialCard__author">{testimonial.name}</p>
                                    <p className="testimonialCard__role">{testimonial.role}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>        

            

            
        </>

        
    );
};