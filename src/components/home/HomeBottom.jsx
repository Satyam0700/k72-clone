import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottom = () => {
  return (
    <div className='flex items-center justify-center gap-2 font-[font500] text-white mb-2'>
        <Link to={"/project"}  className='text-[6.5vw] border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] border-white  rounded-full px-6 uppercase'>Projects</Link>
        <Link to={"/agence"} className='text-[6.5vw] border-2 border-white rounded-full px-6 hover:border-[#D3FD50] hover:text-[#D3FD50]  uppercase'>Agence</Link>
    </div>
  )
}

export default HomeBottom