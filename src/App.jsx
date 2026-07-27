import React, {useEffect, useState} from 'react'
import axios from 'axios'
import Navbar from './Components/Navbar';
import ProductCard from './Components/ProductCard';
import CartScreen from './Pages/CartScreen';

const App = () => {


  const [ProductsData,setProductsData] = useState([]);

 const [isCartOpen, setIsCartOpen] = useState(false)

    const [cartItems, setCartItems] = useState([])

    
     






  
      const getProductsData = async() =>  {

        try {

          let res = await axios('https://fakestoreapi.com/products')

         setProductsData(res.data);
          
          
        } catch (error) {
          console.log("error in api",error);
          
          
        }

      };

        useEffect(() => {
          getProductsData();
        },[])


  return (
    <div className='h-screen gap6'>
    
     <Navbar   setIsCartOpen={setIsCartOpen}/>

        {
          isCartOpen ?   <div className='h-screen'>
        <CartScreen cartItems={cartItems} /> 
      </div>
              :     <div className='grid grid-cols-4 gap-4'>
    {
      ProductsData.map((elem) => {

          let isInCart = cartItems.find((val) => val.id === elem.id )
                
                  


        return <ProductCard key={elem.id} product={elem} isInCart={isInCart} setCartItems ={setCartItems} />
      })
    }
     </div>

        }




 
    
    </div>
  )
}

export default App
