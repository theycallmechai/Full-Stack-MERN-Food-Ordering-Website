import React, { useContext } from 'react'
import './FoodDisplay.css'
import { StoredContext } from '../../context/StoredContext'
import FoodItem from '../FoodItem/FoodItem'; 

const FoodDisplay = ({Category}) => {

    const {Food_list} = useContext(StoredContext)

  return (
    <div className='food-display' id='food-display'>
        <h2> Top Dishes near you</h2>
        <div className="food-display-list">
            {Food_list.map((item,index) => {
              if(Category==="All" || Category===item.category){
                return <FoodItem 
                key={index} 
                _id={item._id} 
                name={item.name} 
                description={item.description} 
                price={item.price} 
                image={item.image} />
            
              }
                })}
        </div>

      
    </div>
  )
}

export default FoodDisplay