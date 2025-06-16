import React, { useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { IoIosStarOutline } from "react-icons/io";
import ProductContext from "../Context/ProductContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, fetchSinglePost, addProductToCart } = useContext(ProductContext);

useEffect(() => {
  if (id) {
    fetchSinglePost(id); 
  }
}, [id]);


  const product = state.product;

  const goBack = () => navigate("/");

  const handleAddToCart = () => {
    addProductToCart(product, navigate);
  };

  if (!product || !product.name) return <div>Loading...</div>;

  return (
 <div className="mt-20">
      <button onClick={goBack} className="ml-32 mb-4">Go Back</button>
    <div className="flex flex-col ml-10 ">
    <div className="flex gap-3 justify-evenly">
      <img src={product.image} alt={product.name} className="w-[400px] h-[300px]" />
      <div>
       <h1 className="text-xl font-semibold w-[200px] text-[#55595C]">{product.name}</h1>
       <hr />
          <div className="flex items-center">
                <div className="flex text-yellow-500">
                  <IoIosStarOutline />
                  <IoIosStarOutline />
                  <IoIosStarOutline />
                  <IoIosStarOutline />
                  <IoIosStarOutline />
                </div>
                <h3 className="text-[#55595C]">0 reviews</h3>
              </div>
              <hr />
              <h2 className="text-[#55595C]">price: ${product.price}</h2>
              <hr />
              <p className="w-[200px] text-[#55595C] font-normal">Description: {product.description}</p>
      </div>    
        <div className="border h-[170px] w-[190px]">
              <h2 className="text-[#55595C] font-light  mt-2 ml-2">price: ${product.price}</h2>
              <hr />
              <h1 className={`text-lg font-light mt-2 ml-2 ${product.countInStock > 0 ? "text-[#55595C]" : "text-red-600"}`}>
  Status : {product.countInStock > 0 ? "In Stock" : "Out of Stock"}
</h1> 
<hr />
<div className="flex text-[#55595C]">
  <h2 className="ml-2 font-light mt-2">Quantity :</h2>
<select name="" id="form-select" className='bg-[#F7F7F9] w-[84px] h-[35px] pl-2 ml-2 mt-2 mb-2'>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
      </select>
</div>
<hr />
<button onClick={handleAddToCart} className="bg-[#6A6A6A] w-[100px] ml-2 h-[30px] text-white uppercase text-xs mt-2">Add to cart</button>

        </div>
    </div>

    <div className="ml-[60px]">
    <div className="w-[400px] bg-[#D2EBf5] h-[45px] text-[#0C3E53] border-[#D2EBf5] p-3 text-sm">
        No Reviews
    </div>

    <h1 className="font-normal text-lg uppercase text-[#55595C]">Write a Customer <br></br> Review</h1>

     <div className="w-[400px] bg-[#D2EBf5] h-[45px] mb-20 text-[#0C3E53] border border-[#D2EBf5] p-3  text-sm">
      Please sign in to write a review
    </div>
    </div>
    </div>
    </div>
  );
}

export default ProductDetails;
