import React from 'react'
import './ExploreMenu.css'
import { Menu_list } from '../../assets/assets'
const ExploreMenu = ({Category, SetCategory}) => {
  return (
    <div className='explore-menu' id='explore-menu'>
      <h1>Explore our menu</h1>
      <p className='explore-menu-text'>Choose from a diverse menu featuring a delectable array of dishes. Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time</p>
      <div className="explore-menu-list">
        {Menu_list.map((Item, Index)=>{
            return(
                
                <div onClick={()=>SetCategory(prev=>prev===Item.menu_name?"All":Item.menu_name)} key={Index} className="explore-menu-list-item">
                    <img className={Category===Item.menu_name?"active":""} src={Item.menu_image} alt="" srcset="" />
                    <p>{Item.menu_name}</p>
                </div>
            )
        })}
      </div>
      <hr />
    </div>
  )
}

export default ExploreMenu
