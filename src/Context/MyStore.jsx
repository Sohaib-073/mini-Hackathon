import { createContext } from "react";

  export const MyStore = createContext();

 export const ContextProvider = ({children}) => {



    


 const [isCartOpen, setIsCartOpen] = useState(false)

    const [cartItems, setCartItems] = useState([])


    return <MyStore.Provider  value={{isCartOpen, setCartItems, cartItems,}}  >
        
        {children}
        
        </MyStore.Provider>

 }