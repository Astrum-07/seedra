import React from 'react'
import BG from "../../assets/img/show-bg.png"
const Contact = () => {
  return (
    <div>
        <div className="mycontainer">
            <div  style={{ backgroundImage: `url(${BG})` }} className="rounded-xl w-full sm:h-[500px] h-auto bg-cover bg-center bg-no-repeat p-5 sm:px-28 flex md:flex-row justify-between flex-col items-center gap-3 my-10 mb-28">
                <div className="l flex flex-col justify-between gap-48 ">
                   <div className="f">
                     <h3 className=' font-semibold text-5xl leading-[112%] -tracking-wider'>Contact us</h3>
                    <p className='font-light text-base leading-[175%]'>Send for us your request and we will get <br /> in touch with you as soon as possible</p>
                   </div>
                   <div className="">
                   <p><i class="fa-solid fa-phone text-green-600"></i> <a className='font-light text-base leading-[175%]' href="tel:+380 98 782 82 23">+380 98 782 82 23</a></p>
                   <p><i class="fa-solid fa-at text-green-600"></i> <a className='font-light text-base leading-[175%]' href="mailto:mailmail@gmail.com">+380 98 782 82 23</a></p>
                   </div>

                </div>

                <div className="r">
                    <form action="">
                        <label  htmlFor="">Name</label><br />
                        <input className='border border-solid border-gray-500 p-2 w-full rounded-2xl outline-none' type="text" placeholder='Your name' />

                            <label  htmlFor="">E-mail</label><br />
                        <input className='border border-solid border-gray-500 p-2 w-full rounded-2xl outline-none' type="email" placeholder='Your email' />
                        <label htmlFor="">Message</label> <br />
                        <textarea className='border border-solid border-gray-600 rounded-2xl p-3 w-full' name="" id=""></textarea>
                        <button typeof='Submit' className='w-40 h-[51px] font-medium text-base leading-[178%] tracking-[-0.04em] px-[33px] py-[11px] rounded-lg bg-green-600 text-white hover:bg-green-400'>Send </button>
                        
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Contact