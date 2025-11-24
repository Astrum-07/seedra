import React from 'react'
import Karam from "../../assets/img/karam.png"
import Klubnika from "../../assets/img/klubnika.png"
import Women from "../../assets/img/women.png"

const Ourblog = () => {
  return (
    <div className='my-6'>
        <div className="mycontainer">
            <div className="parent">
                <div className="top flex items-center justify-between">
                    
                        <h3 className='font-semibold text-4xl leading-[150%] -tracking-wider'>Our blog.</h3>
                        <button className='text-green-600 border border-solid border-gray-400 py-3 px-5 rounded-xl hover:bg-green-200 transition-[1s] cursor-pointer'>Go to our blog</button>

                </div>

                <div className="bot flex flex-col  md:grid grid-cols-3 grid-rows-2 gap-5 my-4">
                    <div className="box1 col-start-1 col-end-3 row-start-1 row-end-2 bg-[#eaf1eb] rounded-2xl flex md:flex-row flex-col items-center justify-between gap-3 pl-6">
                        <div className="l flex flex-col gap-4 lg:w-[40%] md:w-[70%] w-full">
                        <p className='font-normal text-sm leading-[178%] text-gray-600 flex items-center gap-2'><i class="fa-regular fa-clock"></i>12.09.2021</p>
                        <h3 className=' font-semibold text-2xl leading-[131%] tracking-[-0.02em]'>How to plant spinach correctly in winter</h3>
                        <p className=' font-normal text-sm leading-[178%] text-gray-400'>In most areas, successive sowing can be done from early spring until early winter, but more often during hotter months...</p>
                        <button className='bg-white w-[100px] text-green-600 py-2 px-6 rounded-md hover:bg-green-200 transition-[1s] cursor-pointer'>Read</button>
                        </div>

                        <div className="r"><img src={Karam} alt="" /></div>
                    </div>

                    <div className="box2 col-start-3 col-end-4 row-start-1 row-end-3 bg-[#eff2f8] rounded-2xl p-6 relative ">
                         <p className='font-normal text-sm leading-[178%] text-gray-600 flex items-center gap-2'><i class="fa-regular fa-clock"></i>12.09.2021</p>
                        <h3 className='mt-2 font-semibold text-2xl leading-[131%] tracking-[-0.02em]'>How to plant spinach correctly in winter</h3>
                        <p className=' my-2 font-normal text-sm leading-[178%] text-gray-400'>In most areas, successive sowing can be done from early spring until early winter, but more often during hotter months...</p>
                        <button className='bg-white w-[100px] text-green-600 py-2 px-6 rounded-md hover:bg-green-200 transition-[1s] cursor-pointer'>Read</button>
                        <img className='absolute bottom-0 right-0' src={Women} alt="" />
                    </div>

                    <div className="box3 col-start-1 col-end-2 row-start-2 row-end-3 bg-[#eff2f8] rounded-2xl p-6 relative">
                        <p className='font-normal text-sm leading-[178%] text-gray-600 flex items-center gap-2'><i class="fa-regular fa-clock"></i>12.09.2021</p>
                        <h3 className=' font-semibold text-2xl leading-[131%] tracking-[-0.02em] my-3'>How to plant spinach correctly in winter</h3>
                         <button className='bg-white w-[100px] text-green-600 py-2 px-6 rounded-md hover:bg-green-200 transition-[1s] cursor-pointer mb-20'>Read</button>
                        <img className='absolute right-0 bottom-0' src={Klubnika} alt="" />
                    </div>

                      <div className="box4 col-start-2 col-end-3 row-start-2 row-end-3 bg-[#eff2f8] rounded-2xl p-6 relative">
                        <p className='font-normal text-sm leading-[178%] text-gray-600 flex items-center gap-2'><i class="fa-regular fa-clock"></i>12.09.2021</p>
                        <h3 className=' font-semibold text-2xl leading-[131%] tracking-[-0.02em] my-3'>How to plant spinach correctly in winter</h3>
                         <button className='bg-white w-[100px] text-green-600 py-2 px-6 rounded-md hover:bg-green-200 transition-[1s] cursor-pointer mb-20'>Read</button>
                        <img className='absolute right-0 bottom-0' src={Klubnika} alt="" />
                    </div>

                    
                </div>
            </div>
        </div>
    </div>
  )
}

export default Ourblog