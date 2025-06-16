import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './Components/Nav';
import Slider from './Components/Slider';
import ProductsDiv from './Components/ProductsDiv';
import ProductDetails from './Components/ProductDetails';
import Cart from './Components/Cart';

function App() {
  return (
    <div>
          <Nav />
      <Routes>
        <Route path="/" element={
          <>
            <Slider />
            <ProductsDiv />
          </>
        } />
        <Route path="/posts/:id" element={<ProductDetails />} />
        <Route path="/carts" element={<Cart />} />
      </Routes>
    </div>
  );
}

export default App;
