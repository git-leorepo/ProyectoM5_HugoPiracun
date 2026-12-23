import { useEffect, type JSX } from 'react';
import Header from './components/Header';
import { ProductList } from './components/ProductList';
import { CartList } from './components/CartList';
//import { getProducts, getProductsByCategory } from './services/products.service';

function App(): JSX.Element {


  //prueba que firebase traiga la info
  /* useEffect(() => {
    getProductsByCategory('notebooks').then((products) => console.log("Products", products))
  }, []) */

  return (
    <div>
      <Header />
      <CartList />
      <ProductList />

    </div>

  );
}

export default App;