import React from 'react'
import './AppDownoad.css'
import { assets } from '../../assets/assets.js'
const AppDownoad = () => {
  return (
    <div className='app-downoad' id='app-downoad'>
        <p>For better experience download <br />Tomato App</p>
      <div className="app-download-platforms">
        <img src={assets.play_store} alt="" />
        <img src={assets.app_store} alt="" />
      </div>
    </div>
  )
}

export default AppDownoad
