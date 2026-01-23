import { Link,Outlet } from 'react-router-dom'
import './Layuot.css'

const Layuot = () => {
  return (
    <div className='mainheader'>
    <div className='img'>
        <img src="https://static.vecteezy.com/system/resources/thumbnails/055/130/512/small/youtube-logo-iconic-design-red-play-button-minimalist-digital-branding-free-png.png" alt="" />
          <nav className='layuot'>
            <Link className='navlin' to="/">Главная</Link>
            <Link className='navlin' to="/login">Вход</Link>
            <Link className='navlin' to="/register">Регистрация</Link>
            <Link className='navlin' to="/profile">Профиль</Link>
            <Link className='navlin' to="/about">О нас</Link>
        </nav>
       <Outlet></Outlet>
    </div>
    </div>
  )
}

export default Layuot