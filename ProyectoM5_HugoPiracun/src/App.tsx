import { type JSX } from 'react';
import { AppRoutes } from './routes/AppRoutes';
//import { getProducts, getProductsByCategory } from './services/products.service';

function App(): JSX.Element {

  //prueba que firebase traiga la info
  /* useEffect(() => {
    getProductsByCategory('notebooks').then((products) => console.log("Products", products))
  }, []) */

  return <AppRoutes/>  
}

export default App;