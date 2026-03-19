import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './Card/Card.jsx'
import Button from './Button.jsx'
import UserGreetings from './UserGreetings.jsx'
import ProductList from './ProductList.jsx'

function App() {
  const weapons = [
        {id: 1, name: 'Night\'s Edge', damage: 100}, 
        {id: 4, name: 'Meowmere', damage: 300},
        {id: 3, name: 'Sniper Rifle', damage: 200},
        {id: 2, name: 'Terra Prisma', damage: 150} 
    ]
    const armor = []
  return(
      <>
      {armor.length > 0 && <ProductList products={armor} category='Armor' />}
      <UserGreetings username='Alejandro' isLoggedIn={true}></UserGreetings>
      <ProductList products={weapons} category='Weapons'></ProductList>
      </>
  )
}

export default App
