import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Ourproduct = () => {
  const [cart, setCart] = useState([])

  useEffect(() => {
    axios
      .get('https://dummyjson.com/products')
      .then((pro) => setCart(pro.data.products))
      .catch((err) => console.log(err, "Xatolik"))
  }, [])

  return (
    <div className='mycontainer'>
        <div className="top flex items-center justify-between my-3">
                    
                        <h3 className='font-semibold text-4xl leading-[150%] -tracking-wider'>Our Product</h3>
                        <button className='text-green-600 border border-solid border-gray-400 py-3 px-5 rounded-xl hover:bg-green-200 transition-[1s] cursor-pointer'>Go to our blog</button>

                </div>
      <section className='grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4'>
        {
          cart.map((item) => (
            <Link to={`/products/${item.id}`} key={item.id} className="rounded-lg border-2 border-solid border-[#efefef] p-2">
              <img src={item.images} alt="" className='w-full' />
              <p><i class="fa-solid fa-star text-yellow-400"></i> <i class="fa-solid fa-star text-yellow-400"></i> <i class="fa-solid fa-star text-yellow-400"></i>{item.rating}</p>
              <h2 className=' mt-2 font-medium text-base leading-[156%] tracking-[-0.04em]'>{item.title}</h2>
              <p className=' font-semibold text-[28px] leading-[193%] '>{item.price}</p>
            </Link>
          ))
        }
      </section>
    </div>
  )
}

export default Ourproduct
