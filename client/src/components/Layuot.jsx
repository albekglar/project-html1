import React from 'react'
import { Link,Outlet } from 'react-router-dom'
import './layuot.css'

const Layuot = () => {
  return (
    <div className='mainheader'>
    <div className='img'>
        <img src="https://s82079.cdn.ngenix.net/brands/rostics.svg" alt="" />
          <nav className='layuot'>
            <Link className='navlin' to="/">Главная</Link>
            <Link className='navlin' to="/login">Вход</Link>
            <Link className='navlin' to="/login">Вход</Link>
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