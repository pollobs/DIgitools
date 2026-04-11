import './App.css'
import Navbar from './ui/Navbar.jsx'
import Hero from './ui/Hero.jsx'
import Stats from './ui/Stats.jsx'
import Products from './ui/Products.jsx'

const productData = async () => {
  const response = await fetch('../public/data.json')
  return response.json()
}

const productPromise = productData();

function App() {


  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <Stats></Stats>
      <Products productPromise={productPromise}></Products>

    </>
  )
}

export default App
