import React from 'react'
import Showcase from '../../components/Home/Showcase'
import Ourblog from '../../components/Home/Ourblog'
import Ourproduct from '../../components/Home/Ourproduct'
import Swiper from 'swiper'

const Home = () => {
  return (
    <div>
        <Showcase/>
        <Ourproduct/>
        <Ourblog/>

    </div>
  )
}

export default Home