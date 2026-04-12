import './App.css'
import Navbar from './ui/Navbar.jsx'
import Hero from './ui/Hero.jsx'
import Stats from './ui/Stats.jsx'
import Products from './ui/Products.jsx'
import Steps from './ui/Steps.jsx'
import Pricing from './ui/Pricing.jsx'
import Cta from './ui/Cta.jsx'
import Footer from './ui/Footer.jsx'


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
      <Steps></Steps>
      <Pricing></Pricing>
      <Cta></Cta>
      <Footer></Footer>
    </>
  )
}

export default App
