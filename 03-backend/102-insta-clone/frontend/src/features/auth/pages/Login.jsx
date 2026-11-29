import React, { useState } from 'react'
import '../style/form.scss'
import { Link, useNavigate } from 'react-router'
import axios from 'axios'

const Login = () => {

    const [ userInput, setUserInput ] = useState("")
    const [ password, setPassword ] = useState("")
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault()
        setLoading(true)

        try{
            const res = await axios.post("http://localhost:3000/api/auth/login", {
                userInput, password,
            },
            { withCredentials: true })

            console.log(res.data)
            navigate("/")
        }
        catch(err){
            console.log(err.response?.data?.message)
        }
        finally{
            setLoading(false)
        }
    }

    if(loading){
        return <h1>Loading...</h1>
    }

    return (
        <main>
            <div className="form-container">
                <h1>Login</h1>
                <form onSubmit={handleSubmit} >
                    <input
                        onInput={(e) => { setUserInput(e.target.value) }}
                        type="text"
                        name='username'
                        placeholder='Enter username or email' />
                    <input
                        onInput={(e) => { setPassword(e.target.value) }}
                        type="password"
                        name='password'
                        placeholder='Enter password' />
                    <button type='submit'>Login</button>
                </form>
                <p>Don't have an account? <Link className='toggleAuthForm' to="/register">Register</Link></p>
            </div>
        </main>
    )
}

export default Login