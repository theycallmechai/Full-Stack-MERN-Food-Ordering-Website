import React, { useState } from 'react'
import './Home.css'
import Header from '../../components/Header/Header'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'
import AppDownoad from '../../components/AppDownoad/AppDownoad'

const Home = () => {
  const[Category, SetCategory] = useState("All");
  return (
    <div>
      <Header/>
      <ExploreMenu Category = {Category} SetCategory ={SetCategory}/>
      <FoodDisplay Category = {Category}/>
      <AppDownoad/>
    </div>
  )
}

export default Home
