import React from 'react'

const Navbar = ({setIsCartOpen}) => {
  return (
    <div className=' flex items-center justify-between bg-black text-white p-4 '>
       <div   onClick={() => setIsCartOpen(false)} className='text-4xl '>24/7</div>


     <div className='flex gap-10 text-xl'>
        <p 
         onClick={() => setIsCartOpen(false)}
        className='cursor-pointer  hover:text-fuchsia-500'>Home</p>


        <p
        onClick={() => setIsCartOpen(true)}
        className='cursor-pointer hover:text-fuchsia-500'>Cart</p>
        
     </div>
     <button className=' border border-white p-1.5 w-20 rounded-xl bg-white text-black '>Login</button>
    </div>
  )
}

export default Navbar
