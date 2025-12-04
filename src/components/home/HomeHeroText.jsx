import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
    return (
        <div className='font-[font300] text-center text-white pt-5'>
            <div className='text-[9.5vw] uppercase leading-[8vw] flex items-center justify-center'>The spark for</div>
            <div className='text-[9.5vw] uppercase leading-[8vw] flex items-center justify-center'>
                all
                <div className='h-[8vw] w-[16vw] overflow-hidden rounded-full -mt-5'><Video /></div>
                things
            </div>
            <div className='text-[9.5vw] uppercase leading-[8vw] flex items-center justify-center'>creative</div>
        </div>
    )
}

export default HomeHeroText