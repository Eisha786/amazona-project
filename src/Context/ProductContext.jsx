import { createContext , useReducer } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const ProductContext = createContext()

const initialState = {
    products: [],
    product : {},
    cartItems : []
}


const reducer = (state , action) => {
    switch(action.type){
        case "GET_ALL_PRODUCTS":
            return{
                ...state,
              products : action.payload
            }

        case "GET_SINGLE_PRODUCTS":
            return{
                ...state,
              product : action.payload
            }

        case "ADD_CART_ITEM":
            return{
                ...state,
              cartItems: Array.isArray(action.payload) ? action.payload : []
        }


         case "GET_ALL_CART_ITEMS":
            return{
                ...state,
               cartItems: Array.isArray(action.payload) ? action.payload : []
        }

         case "REMOVE_CART_ITEM":
            return{
             ...state,
          cartItems: Array.isArray(action.payload) ? action.payload : []

        }

           default:
      return state; 
    }
}

export const ProductProvider = ({children}) =>{

 const { id } = useParams();


    const[state , dispatch] = useReducer(reducer,initialState)

       const fetchingProducts = async () => {
            try {
                const res = await axios.get(`http://localhost:8000/products`)
                dispatch({type : "GET_ALL_PRODUCTS", payload : res.data})
                console.log(res.data);
                
            } catch (error) {
                console.log("Error while fetching posts: => ", error);
            }
        }

const fetchSinglePost = async (id) => {
  try {
    const res = await axios.get(`http://localhost:8000/products/${id}`);
    dispatch({ type: "GET_SINGLE_PRODUCTS", payload: res.data });
  } catch (error) {
    console.log("Error while fetching product: => ", error);
  }
};



     const addProductToCart = async (product, navigate) => {
    try {
      const res = await axios.post(`http://localhost:8000/carts`, product);
      dispatch({ type: "ADD_CART_ITEM", payload: res.data });
      navigate("/carts");
    } catch (error) {
      console.log("Error adding product to cart:", error);
    }
  };


     const fetchingCartItems = async () =>{
          try {
              const res = await axios.get(`http://localhost:8000/carts`);
            dispatch({ type: "GET_ALL_CART_ITEMS", payload: res.data })
          } catch (error) {
                console.log("Error while fetching posts: => ", error);
          }
        }

        const handleDelete = async (itemId) => {
            try {
                await axios.delete(`http://localhost:8000/carts/${itemId}`);
                const res = await axios.get(`http://localhost:8000/carts`);
                dispatch({ type: "REMOVE_CART_ITEM", payload: res.data })
            } catch (error) {
                console.log("Error while deleting item: ", error);
            }
        };

    return(
        <ProductContext.Provider value={{fetchingProducts , fetchSinglePost , addProductToCart, fetchingCartItems, handleDelete,  state}}>{children}</ProductContext.Provider>
    )
}

export default ProductContext;
