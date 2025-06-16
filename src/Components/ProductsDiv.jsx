// import axios from "axios";
import { IoIosStarOutline } from "react-icons/io";
import ProductContext from "../Context/ProductContext";
import { useEffect, useState , useContext } from "react";
import { Link } from "react-router-dom";
import ProductDetails from "./ProductDetails";

function ProductsDiv() {
    const {state , fetchingProducts} = useContext(ProductContext)
    useEffect(() =>{
      fetchingProducts()
    },[]);

  return (
    <div className="flex flex-col ml-20">
      <h1 className="uppercase font-semibold text-xl">Latest Products</h1>
      <div className="flex flex-wrap gap-5">
   {state?.products?.map((pro) => (
  <Link key={pro.id} to={`/posts/${pro.id}`}>
    <div className="my-3 p-3 rounded border w-[200px] h-[300px] gap-2 flex flex-col">
      <img src={pro.image} alt={pro.name} />
      <span>{pro.name}</span>
      <div className="flex items-center">
        <div className="flex text-yellow-500">
          <IoIosStarOutline />
          <IoIosStarOutline />
          <IoIosStarOutline />
          <IoIosStarOutline />
          <IoIosStarOutline />
        </div>
        <h3>0</h3>
      </div>
      <h1>{pro.price}</h1>
    </div>
  </Link>
))}

  
    </div>
      </div>
  );
}

export default ProductsDiv;
