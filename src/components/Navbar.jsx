import React from 'react'

const Navbar = () => {
  return (
    <div>
        <nav className="bg-slate-700 flex justify-between text-white">
            <div className="logo">  
                <span className='font-bold text-xl mx-9'>iTASK</span>
            </div>
            <ul className='flex gap-10
             mx-9'>
                <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
                <li className='cursor-pointer hover:font-bold transition-all'> Your task</li>
            </ul>
        </nav>
    </div>
  )
}

export default Navbar   