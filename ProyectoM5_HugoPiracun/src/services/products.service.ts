import {
    collection,
    getDocs,
    doc,
    getDoc,
    query,
    where,
    orderBy,
} from "firebase/firestore";
import { db } from "../config/firebase";
import type { Product } from "../types/product.types";


//Obtener todos los productos:
export const getProducts = async (): Promise<Product[]> =>{

    //Simular un error para que no carguen productos desde firestore
    //throw new Error ("Error al cargar productos desde firestore");

    const snapshot = await getDocs(collection(db, "products"));
    //la captura de los productos que estan en la BD
    return snapshot.docs.map((doc) =>{
        const data = doc.data();
        return {
            id: doc.id,
            ...data,
            createdAt: data.createdAt?.toDate(),
            updatedAt: data.updatedAt?.toDate(),
        } as Product;
    });
};

//Obtener un p[roducto por id
export const getProductById = async (id: string): Promise<Product | null> =>{
    const ref =  doc(db, "products", id);
    const snapshot = await getDoc (ref);

    if(!snapshot.exists()) return null;
    const data = snapshot.data();

    return {
        id: snapshot.id,
        ...data,
        createdAt: data.createdAt?.toDate(),
        updatedAt: data.updatedAt?.toDate(),
    }as Product;
};

//Obtener productos por categoria

export const getProductsByCategory= async (categoryId: Product["categoryId"],):Promise<Product[]>=>{
    const q = query(
        
        collection (db, "products"),
        where ("categoryId", "==", categoryId),
        orderBy("price", "asc"),
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map((doc)=>{
        const data = doc.data();
        return {
            id: doc.id,
            ...data,
            createdAt: data.createdAt?.toDate(),
            updatedAt: data.updatedAt?.toDate(),
        } as Product;
    });
};



