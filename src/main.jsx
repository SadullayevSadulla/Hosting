import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Header from './components/Header/header.jsx'
import Main from './components/Main/main.jsx'
import MainBor from './components/mainBor/mainBor.jsx'
import MainR from './components/mainR/mainR.jsx'
import Footer from './components/Footer/footer.jsx'
import BurgerDriver from './components/Burger/burgerDeiver.jsx'
createRoot(document.getElementById('root')).render(
  <>
    <App />
    <Header />
    <Main />
    <MainBor/>
    <MainR/>
    <Footer/>
  </>
)
