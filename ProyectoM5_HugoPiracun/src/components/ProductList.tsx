import { useCart } from '../context/cart/useCart';
import '../styles/ProductList.css';
import type { Product } from '../types/product.types';

const products: Product[] = [
    {
        id: "1",
        name: "MacBook Air 15\" M3 (16GB / 512GB)",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
        description: "Laptop ultraligera con chip Apple M3, pantalla Liquid Retina de 15 pulgadas, hasta 18 horas de batería y diseño silencioso sin ventilador.",
        price: 1299,
        stock: 0,
    },
    {
        id: "2",
        name: "Lenovo ThinkPad X1 Carbon Gen 12",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
        description: "Laptop empresarial con chasis de fibra de carbono, procesador Intel Core Ultra, pantalla de 14 pulgadas y teclado ergonómico de alta precisión.",
        price: 1549,
        stock: 8,
    },
    {
        id: "3",
        name: "ASUS ROG Zephyrus G14 (RTX 4060)",
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80",
        description: "Laptop compacta de alto rendimiento con pantalla OLED de 14 pulgadas a 120 Hz, GPU NVIDIA GeForce RTX 4060 y chasis de aluminio.",
        price: 1499,
        stock: 6,
    },
    {
        id: "4",
        name: "HP Spectre x360 14 Táctil 2-en-1",
        image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80",
        description: "Laptop convertible 2-en-1 con pantalla táctil 2.8K OLED, bisagra de 360 grados, cámara IR de 9 MP y lápiz óptico recargable.",
        price: 1349,
        stock: 10,
    },
    {
        id: "5",
        name: "Dell XPS 13 Plus (16GB / 1TB SSD)",
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80",
        description: "Ultrabook minimalista con fila superior capacitiva táctil, teclado edge-to-edge, pantalla InfinityEdge sin bordes y carga rápida USB-C.",
        price: 1399,
        stock: 7,
    },
    {
        id: "6",
        name: "Acer Swift Go 14 OLED",
        image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80",
        description: "Laptop liviana para productividad y estudio con panel OLED de 14 pulgadas, Wi-Fi 6E, puertos Thunderbolt 4 y lector de huellas.",
        price: 799,
        stock: 18,
    },
    {
        id: "7",
        name: "MSI Katana 15 Gaming (RTX 4070)",
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80",
        description: "Laptop gamer con pantalla FHD de 15.6 pulgadas a 144 Hz, gráfica RTX 4070, teclado retroiluminado de 4 zonas y refrigeración Cooler Boost 5.",
        price: 1249,
        stock: 5,
    },
    {
        id: "8",
        name: "Huawei MateBook D 16 (i7 / 16GB)",
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80",
        description: "Laptop de pantalla amplia 16:10 de 16 pulgadas con bordes reducidos, antena de largo alcance y peso ligero para trabajo multitarea.",
        price: 849,
        stock: 15,
    },
    {
        id: "9",
        name: "iPad Air 11\" M2 Wi-Fi (256GB)",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80",
        description: "Tablet versátil con pantalla Liquid Retina de 11 pulgadas, chip M2, cámara frontal horizontal y compatibilidad con Apple Pencil Pro.",
        price: 699,
        stock: 22,
    },
    {
        id: "10",
        name: "iPad Pro 13\" M4 Ultra Retina XDR",
        image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=800&q=80",
        description: "Tablet profesional ultradelgada con pantalla Tandem OLED de 13 pulgadas, chip M4, soporte ProMotion de 120 Hz y puerto Thunderbolt.",
        price: 1299,
        stock: 9,
    },
    {
        id: "11",
        name: "Samsung Galaxy Tab S9 FE (128GB)",
        image: "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?auto=format&fit=crop&w=800&q=80",
        description: "Tablet con pantalla de 10.9 pulgadas a 90 Hz, resistencia al agua y polvo IP68, altavoces estéreo AKG y S Pen incluido en la caja.",
        price: 449,
        stock: 19,
    },
    {
        id: "12",
        name: "Samsung Galaxy Tab S9 Ultra (512GB)",
        image: "https://images.unsplash.com/photo-1632882765546-1ee75f53becb?auto=format&fit=crop&w=800&q=80",
        description: "Tablet de gran formato con pantalla Dynamic AMOLED 2X de 14.6 pulgadas, modo DeX de escritorio, batería de 11,200 mAh y S Pen.",
        price: 1149,
        stock: 6,
    },
    {
        id: "13",
        name: "Xiaomi Pad 6 (8GB / 256GB)",
        image: "https://images.unsplash.com/photo-1587033411391-5d9e51cce126?auto=format&fit=crop&w=800&q=80",
        description: "Tablet con pantalla WQHD+ de 11 pulgadas a 144 Hz, procesador Snapdragon 870, cuatro altavoces Dolby Atmos y cuerpo metálico unibody.",
        price: 379,
        stock: 24,
    },
    {
        id: "14",
        name: "Lenovo Tab P12 con Teclado y Stylus",
        image: "https://images.unsplash.com/photo-1527690754029-4272c412c487?auto=format&fit=crop&w=800&q=80",
        description: "Tablet de 12.7 pulgadas resolución 3K ideal para notas, lectura y entretenimiento, incluye lápiz óptico y funda teclado desmontable.",
        price: 399,
        stock: 16,
    },
    {
        id: "15",
        name: "iPhone 16 Pro (256GB)",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80",
        description: "Smartphone con estructura de titanio, pantalla Super Retina XDR ProMotion de 6.3 pulgadas y sistema de cámaras con zoom óptico avanzado.",
        price: 1099,
        stock: 11,
    },
    {
        id: "16",
        name: "iPhone 15 (128GB)",
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
        description: "Celular con Dynamic Island, cámara principal de 48 MP, conector USB-C y chip A16 Bionic para rendimiento fluido diario.",
        price: 799,
        stock: 20,
    },
    {
        id: "17",
        name: "Samsung Galaxy S24 Ultra (256GB)",
        image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80",
        description: "Celular de gama alta con pantalla Dynamic AMOLED 2X de 6.8 pulgadas, S Pen integrado y cámara principal de 200 MP.",
        price: 1199,
        stock: 9,
    },
    {
        id: "18",
        name: "Samsung Galaxy A55 5G (256GB)",
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80",
        description: "Smartphone de gama media con marco de aluminio, pantalla Super AMOLED de 6.6 pulgadas a 120 Hz, resistencia IP67 y batería de 5,000 mAh.",
        price: 429,
        stock: 28,
    },
    {
        id: "19",
        name: "Google Pixel 8a (128GB)",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
        description: "Smartphone con procesador Google Tensor G3, pantalla Actua OLED de 6.1 pulgadas a 120 Hz y fotografía computacional destacada en baja luz.",
        price: 499,
        stock: 25,
    },
    {
        id: "20",
        name: "Google Pixel 9 Pro (256GB)",
        image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80",
        description: "Celular insignia con triple cámara trasera, pantalla Super Actua de 6.3 pulgadas, carga rápida y funciones avanzadas de inteligencia artificial.",
        price: 999,
        stock: 12,
    },
    {
        id: "21",
        name: "Xiaomi 14T Pro (512GB / 12GB)",
        image: "https://images.unsplash.com/photo-1567581935884-334972355ca7?auto=format&fit=crop&w=800&q=80",
        description: "Smartphone con óptica Leica, pantalla AMOLED de 6.67 pulgadas a 144 Hz, carga hiperrápida de 120W y procesador de alto desempeño.",
        price: 699,
        stock: 14,
    },
    {
        id: "22",
        name: "Nothing Phone (2a) (256GB)",
        image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=800&q=80",
        description: "Celular con interfaz luminosa Glyph en la parte trasera, pantalla AMOLED de 120 Hz, doble cámara de 50 MP y diseño transparente distintivo.",
        price: 389,
        stock: 21,
    },
    {
        id: "23",
        name: "Sony WH-1000XM5 Audífonos Inalámbricos",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
        description: "Audífonos circumaurales con cancelación activa de ruido líder, hasta 30 horas de autonomía, carga rápida USB-C y conexión multipunto.",
        price: 349,
        stock: 17,
    },
    {
        id: "24",
        name: "Apple AirPods Pro (2.ª gen) USB-C",
        image: "https://images.unsplash.com/photo-1600294093566-c2161b53471b?auto=format&fit=crop&w=800&q=80",
        description: "Audífonos intraurales con cancelación activa de ruido adaptativa, audio espacial personalizado y estuche MagSafe con altavoz y resistencia IP54.",
        price: 249,
        stock: 26,
    },
    {
        id: "25",
        name: "Bose QuietComfort Ultra Headphones",
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80",
        description: "Audífonos inalámbricos con modo inmersivo espacial, almohadillas de espuma viscoelástica y llamadas claras con arreglo de micrófonos.",
        price: 429,
        stock: 8,
    },
    {
        id: "26",
        name: "JBL Charge 5 Parlante Bluetooth Portátil",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
        description: "Altavoz portátil con sonido potente JBL Pro, certificación IP67 contra agua y polvo, hasta 20 horas de batería y función powerbank.",
        price: 179,
        stock: 23,
    },
    {
        id: "27",
        name: "HyperX Cloud III Audífonos Gamer",
        image: "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=800&q=80",
        description: "Diadema gamer con transductores angulados de 53 mm, micrófono desmontable de 10 mm con cancelación de ruido y diadema de memoria acolchada.",
        price: 99,
        stock: 29,
    },
    {
        id: "28",
        name: "Keychron Q1 Pro Teclado Mecánico Inalámbrico",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
        description: "Teclado mecánico 75% con cuerpo de aluminio CNC, switches hot-swappable, retroiluminación RGB y conectividad Bluetooth 5.1 o cableada.",
        price: 199,
        stock: 13,
    },
    {
        id: "29",
        name: "Logitech MX Master 3S Mouse Ergonómico",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80",
        description: "Mouse inalámbrico de precisión con sensor de 8,000 DPI sobre vidrio, rueda electromagnética MagSpeed, clics silenciosos y multidispositivo.",
        price: 99,
        stock: 31,
    },
    {
        id: "30",
        name: "Logitech MX Keys S Teclado Inalámbrico",
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?auto=format&fit=crop&w=800&q=80",
        description: "Teclado de perfil bajo con teclas cóncavas de tacto suave, retroiluminación inteligente adaptable y teclas de automatización personalizables.",
        price: 109,
        stock: 20,
    },
    {
        id: "31",
        name: "Razer Viper V3 Pro Mouse Gaming",
        image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80",
        description: "Mouse ultraligero simétrico diseñado para esports con sensor óptico de 35,000 DPI, switches ópticos Gen-3 y tasa de sondeo de hasta 8,000 Hz.",
        price: 159,
        stock: 12,
    },
    {
        id: "32",
        name: "Anker 737 Power Bank 24,000mAh 140W",
        image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80",
        description: "Batería portátil de alta capacidad con carga bidireccional USB-C PD 3.1 de 140W, pantalla digital inteligente y compatibilidad con laptops.",
        price: 129,
        stock: 30,
    },
    {
        id: "33",
        name: "UGreen Nexode Cargador GaN 100W 4 Puertos",
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
        description: "Cargador compacto de nitruro de galio con tres puertos USB-C y un USB-A para alimentar laptop, tablet y celular simultáneamente con seguridad térmica.",
        price: 69,
        stock: 35,
    },
    {
        id: "34",
        name: "Belkin BoostCharge Pro Cargador MagSafe 3-en-1",
        image: "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=800&q=80",
        description: "Estación de carga inalámbrica de escritorio con soporte magnético de 15W, base para reloj inteligente y espacio para audífonos inalámbricos.",
        price: 149,
        stock: 14,
    },
    {
        id: "35",
        name: "CalDigit TS4 Dock Thunderbolt 4 (18 Puertos)",
        image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=800&q=80",
        description: "Estación de acoplamiento profesional con hasta 98W de carga al host, lector SD/microSD UHS-II, Ethernet 2.5GbE y soporte multi-monitor.",
        price: 399,
        stock: 7,
    },
    {
        id: "36",
        name: "LG UltraGear 27\" QHD Nano IPS 165Hz",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
        description: "Monitor gamer de 27 pulgadas resolución 2560x1440, tiempo de respuesta de 1 ms GtG, compatibilidad G-SYNC y HDR10 con ajuste de altura.",
        price: 329,
        stock: 11,
    },
    {
        id: "37",
        name: "Dell UltraSharp U2723QE Monitor 27\" 4K USB-C",
        image: "https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&w=800&q=80",
        description: "Monitor 4K IPS Black con hub USB-C de 90W, excelente fidelidad de color para diseño y edición, y conectividad RJ45 integrada.",
        price: 579,
        stock: 9,
    },
    {
        id: "38",
        name: "Samsung Odyssey OLED G9 49\" Curvo",
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80",
        description: "Monitor ultrawide curvo 32:9 de 49 pulgadas con panel QD-OLED, tasa de refresco de 240 Hz, 0.03 ms de respuesta y modo Smart TV integrado.",
        price: 1599,
        stock: 4,
    },
    {
        id: "39",
        name: "BenQ ScreenBar Halo Luz para Monitor",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
        description: "Barra de iluminación asimétrica sin reflejos en pantalla con control inalámbrico, luz ambiental trasera y ajuste automático de brillo.",
        price: 169,
        stock: 16,
    },
    {
        id: "40",
        name: "Samsung T7 Shield SSD Externo 2TB USB 3.2",
        image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=800&q=80",
        description: "Unidad de estado sólido portátil de 2TB con velocidades de lectura de hasta 1,050 MB/s, recubrimiento de goma y protección IP65.",
        price: 169,
        stock: 27,
    },
    {
        id: "41",
        name: "WD Black SN850X NVMe SSD 1TB con Disipador",
        image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80",
        description: "SSD interno PCIe Gen4 x4 de alto rendimiento con velocidades de hasta 7,300 MB/s, ideal para PC de escritorio y consola PlayStation 5.",
        price: 109,
        stock: 22,
    },
    {
        id: "42",
        name: "SanDisk Extreme PRO microSDXC 256GB UHS-I",
        image: "https://images.unsplash.com/photo-1618410320928-25228d811631?auto=format&fit=crop&w=800&q=80",
        description: "Tarjeta de memoria microSD de alta velocidad para grabación de video 4K UHD, drones, cámaras de acción y smartphones compatibles.",
        price: 39,
        stock: 45,
    },
    {
        id: "43",
        name: "Logitech Brio 4K Cámara Web con HDR",
        image: "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?auto=format&fit=crop&w=800&q=80",
        description: "Webcam profesional Ultra HD 4K con campo de visión ajustable, encuadre automático RightSight y micrófonos duales con reducción de ruido.",
        price: 189,
        stock: 15,
    },
    {
        id: "44",
        name: "Elgato Wave:3 Micrófono USB de Condensador",
        image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
        description: "Micrófono de transmisión con patrón cardioide, procesamiento de audio por hardware Clipguard anti-saturación y mezclador digital Wave Link.",
        price: 149,
        stock: 13,
    },
    {
        id: "45",
        name: "Elgato Stream Deck MK.2 (15 Teclas LCD)",
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80",
        description: "Controlador de escritorio con 15 teclas LCD personalizables para atajos de streaming, edición de video, macros de desarrollo y control de escenas.",
        price: 149,
        stock: 11,
    },
    {
        id: "46",
        name: "Apple Watch Series 10 GPS 42mm",
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
        description: "Smartwatch con pantalla OLED gran angular más luminosa, diseño delgado, sensores de salud y entrenamiento, y resistencia al agua hasta 50 m.",
        price: 399,
        stock: 18,
    },
    {
        id: "47",
        name: "Garmin Forerunner 265 Reloj GPS Deportivo",
        image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80",
        description: "Reloj deportivo con pantalla AMOLED táctil, métricas de entrenamiento, preparación para entrenar, GPS multibanda y hasta 13 días de batería.",
        price: 449,
        stock: 10,
    },
    {
        id: "48",
        name: "ASUS ZenWiFi AX6600 Sistema Mesh Wi-Fi 6 (Pack 2)",
        image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
        description: "Sistema de red mallada tribanda Wi-Fi 6 para cobertura amplia en viviendas de varios niveles, con seguridad de red integrada y configuración sencilla.",
        price: 299,
        stock: 12,
    },
    {
        id: "49",
        name: "Kindle Paperwhite Signature Edition (32GB)",
        image: "https://images.unsplash.com/photo-1592496001020-d31bd830651f?auto=format&fit=crop&w=800&q=80",
        description: "Lector electrónico con pantalla de 6.8 pulgadas sin reflejos, luz cálida ajustable, carga inalámbrica y resistencia al agua IPX8.",
        price: 189,
        stock: 20,
    },
    {
        id: "50",
        name: "Peak Design Everyday Backpack 20L",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
        description: "Mochila resistente a la intemperie con divisores flexibles FlexFold, compartimento acolchado para laptop de hasta 16 pulgadas y accesos laterales.",
        price: 259,
        stock: 14,
    },
]

export function ProductList() {

    //Llamo al contexto useCart
    const {addToCart} = useCart();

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