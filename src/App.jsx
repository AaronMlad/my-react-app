import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './Card/Card.jsx'
import Button from './Button.jsx'

function App() {
  return(
      <>
      <Card name="Ben" desc="Why did the chicken cross the road?"/>
      <Card name="Ja" desc="To get to the other side."/>
      <Card name="Min" desc="Because you didn't fuckin cook it."/>
      <Card />
      <Button />
      </>
  )
}

export default App
