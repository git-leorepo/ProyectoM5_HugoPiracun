export type CategoryId = "accesories" | "monitors" | "notebooks";

export interface Product {
    id: string;
    name: string;
    image: string;
    description: string;
    price: number;    
    stock: number;
    categoryId: CategoryId;
    createdAt?: Date;
    updatedAt?: Date;


}