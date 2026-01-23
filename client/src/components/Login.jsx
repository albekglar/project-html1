import { useState } from 'react'
import {Link} from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const navigate = useNavigate();
    const [form,setForm] = useState(
        {
            username:"",
            password:"",

        }
    );

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/profile')
    };





  return (
    <div>
        <h2>Страница входа</h2>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="">Логин</label>
                <input
                value={form.username}
                onChange={(e) => setForm({...form,username:e.target.value})}
                placeholder='User'/>
            </div>
            <div>
                <label htmlFor="">Пароль</label>
                <input
                value={form.password}
                onChange={(e) => setForm({...form,password:e.target.value})}
                placeholder='Password'/>
            </div>
            <button type='submit'>Войти</button>
        </form>
        <p>У вас нет аккаунта? <Link to='/register'>Зарегистрироваться</Link></p>
        <p>
            <button>Вернуться на главную страницу</button>
        </p>
    </div>
  )
}

export default Login