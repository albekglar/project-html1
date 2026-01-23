import { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import './Register.css'
const Register = () => {
    const navigate = useNavigate();
    const [form,setForm] = useState(
        {
            username:"",
            password:"",
            email:""

        }
    );

    const handleSubmit = (e) => {   
        e.preventDefault();
        alert('Пользователь успешно зарегистрирован')
        navigate('/profile')
    };



  return (
    <div className='Register'>
        <h2>Cтраница регистрации</h2>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="">Имя пользователя</label>
                <input
                value={form.username}
                onChange={(e) => setForm({...form,username:e.target.value})}
                placeholder='Имя пользователя'/>
            </div>
            <div>
                <label htmlFor="">Пароль</label>
                <input
                value={form.password}
                onChange={(e) => setForm({...form,password:e.target.value})}
                placeholder='Пароль'/>
            </div>
            <div>
                <label htmlFor="">Email</label>
                <input
                value={form.email}
                onChange={(e) => setForm({...form,email:e.target.value})}
                placeholder='Email'/>
            </div>
            <button  type='submit'>Зарегистрироваться</button>
        </form>
        <div>
            <p>У вас уже есть аккаунт? <a href="">Войти</a></p>
            
        </div>
    </div>
  )
}


export default Register