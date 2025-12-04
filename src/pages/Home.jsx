import React from 'react'
import Video from '../components/home/Video'
import HomeBottom from '../components/home/HomeBottom'
import HomeHeroText from '../components/home/HomeHeroText'

const Home = () => {
  return (
    <div>
      <div className='w-screen h-screen fixed'>
        <Video />
      </div>
      <div className='w-screen h-screen relative flex flex-col justify-between'>
        <HomeHeroText />
        <HomeBottom />
      </div>
    </div>
  )
}

export default Home