import React from 'react'
import './Register.css'

const Register = () => {
  return (
    <div className='Register'>
        <h2>Cтраница регистрации</h2>
        <form>
            <div className='blog'>
                <label htmlFor="">Введите имя</label>
                <input type="text" placeholder='Имя пользователя' />
            </div>
              <div className='blog'>
                <label htmlFor="">Введите пароль</label>
                <input type="text" placeholder='Пароль' />
            </div>
              <div className='blog'>
                <label htmlFor="">Потверждение</label>
                <input type="text" placeholder='Потверждениие пароля' />
            </div>
              <div className='blog'>
                <label htmlFor="">Email</label>
                <input type="text" placeholder='Email' />
            </div>
            <button className='button'>Зарегистрироваться</button>

        </form>
        <div>
            <p>У вас уже есть аккаунт? <a href="">Войти</a></p>
            
        </div>
    </div>
  )
}

export default Register