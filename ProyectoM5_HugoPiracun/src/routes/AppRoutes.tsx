import { Route, Routes } from "react-router-dom"
import { MainLayout } from "../layout/MainLayout"
import { HomePage } from "../pages/HomePage"
import { CartPage } from "../pages/CartPage"
import {ProductsPage} from "../pages/ProductsPage"

export const AppRoutes = () => {
    return (
        <Routes>
            <Route element = {<MainLayout/>}>                                    
                <Route path="/" element={<HomePage/>} />
                <Route path="/products" element= {<ProductsPage/>} />
                <Route path="/cart" element={<CartPage/>} />                
            </Route>
        </Routes>
        
    );
};