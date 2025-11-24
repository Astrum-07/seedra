import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Details = () => {
    const [data, setData]= useState([])
    const param =useParams()
      useEffect(() => {
    axios
      .get(`https://dummyjson.com/products/${param.id}`)
      .then((pro) => setData(pro.data))
      .catch((err) => console.log(err, "Xatolik"))
  }, [param.id])

  return (
    <div>
        {
           <div className="mycontainer flex sm:flex-row flex-col gap-5 items-center justify-between h-[80vh]">
            <div className="l">
                <img className='w-[400px]' src={data.images} alt="" />
            </div>
            <div className="r w-[50%]">
                <h1 className='font-semibold text-2xl leading-[131%] tracking-[-0.02em]'>{data.title}</h1>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Distinctio nisi rerum minima asperiores fugiat labore aut autem maiores ullam doloremque. Et commodi architecto sit veniam! Distinctio, odio. Totam fugiat, accusantium similique itaque quia debitis architecto temporibus fuga reprehenderit voluptatem tempora odio beatae provident explicabo natus? Harum necessitatibus vel alias doloribus ducimus consectetur neque tenetur reiciendis, veritatis eaque sed aut voluptas minus ab saepe omnis ullam cumque! Velit odio quo delectus repudiandae similique eveniet non dolore doloremque laboriosam numquam omnis reiciendis nesciunt voluptates cum explicabo, eos magni ad rem quibusdam. Eos voluptas perferendis saepe ratione corrupti rem obcaecati laborum tempore odio!</p>
            </div>
           </div>
        }
    </div>
  )
}

export default Details