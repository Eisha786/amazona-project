import React, { useEffect, useState  , useContext} from 'react';
import axios from 'axios';
import { ImBin2 } from "react-icons/im";
import ProductContext from '../Context/ProductContext';

function Cart() {

    // const[cartItems, setCartItems] = useState([]);
    // console.log(cartItems);
  

  const { state, fetchingCartItems , handleDelete } = useContext(ProductContext);



    useEffect (()=>{
    fetchingCartItems();
    },[])

    const total = state.cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className=''>
    <div className='flex'>
   <div className="flex flex-col justify-center mt-2">
  <h1 className="uppercase font-semibold text-xl ml-20">Shopping Cart</h1>
  {state?.cartItems?.map((item) => (
    <div>
    <div key={item.id} className='flex gap-10 justify-evenly'>
        <div className='flex gap-6 mt-5'>
              <img src={item.image} alt={item.name} className="w-21 h-20 rounded " />
      <a className='w-32 underline cursor-pointer text-[#1A1A1A] text-sm font-normal'>{item.name}</a>
      <h2>{item.price}</h2>
      <select name="" id="form-select" className='bg-[#F7F7F9] w-[80px] h-[30px] pl-2'>
        <option value="1" className=''>1</option>
        <option value="2">2</option>
        <option value="3">3</option>
      </select>

      <ImBin2 onClick={() => handleDelete(item.id)} className='mt-2'/>

        </div>
 
    </div>
      <hr  className='mt-[20px] mb-[20px] w-[520px] text-black ml-20'/>
    </div>
  ))}
   </div>
     <div className='border w-[300px] h-[110px] pl-4 mt-5'>
        <h1 className='text-2xl'>Subtotal ({state.cartItems.length}) items</h1>
        <h3>${total.toFixed(2)}</h3> 
        <hr />
        <button className='bg-black w-[180px] h-[33px] uppercase text-white text-xs mt-2 mb-2'>Proceed to Checkout</button>
    </div>
</div>
  <h2 className='text-[#55595C] ml-20'>Copyright © 2025 Umair's Shop</h2>
</div>
  )
}

export default Cart;
