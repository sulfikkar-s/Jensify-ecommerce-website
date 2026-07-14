import React, { useReducer, useState } from 'react'
import './signup.css'
import { useNavigate } from 'react-router-dom'

function Signup() {

  const [error, setError] = useState("")
  const navigate = useNavigate()

  const reducer = (state, action) => {
    setError("")

    switch(action.type){
      case "name":
        return { ...state, name: action.payload }

      case "email":
        return { ...state, email: action.payload }

      case "password":
        return { ...state, password: action.payload }

      case "confirmpas":
        return { ...state, confirmpass: action.payload }

      case "clr":
        return {
          name:"",
          email:"",
          password:"",
          confirmpass:""
        }

      default:
        return state
    }
  }

  const [state, disptch] = useReducer(reducer,{
    name:"",
    email:"",
    password:"",
    confirmpass:""
  })


  const submite = async (e) => {
    e.preventDefault()

    if(!state.name){
      setError("Fill the name")
      return
    }

    if(!state.email){
      setError("Enter email id")
      return
    }

    if(state.password.length < 8){
      setError("Password should be 8 characters")
      return
    }

    if(state.password !== state.confirmpass){
      setError("Password does not match")
      return
    }

    const res = await fetch('http://localhost:3001/user')
    const users = await res.json()

    const emailHandle = users.some((u)=>u.email === state.email)
    const nameHandle = users.some((u)=>u.name === state.name)

    if(nameHandle){
      setError("Username already exists")
      return
    }

    if(emailHandle){
      setError("Email already exists")
      return
    }

  

    const newUser = await fetch('http://localhost:3001/user',{
      method:'POST',
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify(state)
    })

    const createdUser = await newUser.json()

   

    let user = {
        userId: createdUser.id,
        username: createdUser.name,
        role: createdUser.role
      }

      localStorage.setItem("user", JSON.stringify(user))

    

    navigate('/', { replace:true })

    disptch({type:'clr'})
  }


  return (
    <div className='hed'>
      <div className='contain'>
        <div className='Forms'>

          <form onSubmit={submite}>

            <h1 style={{
              textAlign:"center",
              fontSize:"30px",
              fontWeight:"700",
              color:"#faab84f0",
              marginBottom:"20px"
            }}>
              SignUp
            </h1>

            <input
              type="text"
              placeholder="Enter your name"
              value={state.name}
              onChange={(e)=>disptch({type:"name", payload:e.target.value})}
            />

            <input
              type="email"
              placeholder="Enter your email"
              value={state.email}
              onChange={(e)=>disptch({type:"email", payload:e.target.value})}
            />

            <input
              type="password"
              placeholder="Enter password"
              value={state.password}
              onChange={(e)=>disptch({type:"password", payload:e.target.value})}
            />

            <input
              type="password"
              placeholder="Confirm password"
              value={state.confirmpass}
              onChange={(e)=>disptch({type:"confirmpas", payload:e.target.value})}
            />

            {error && <p style={{color:"red"}}>{error}</p>}

            <button>Signup</button>

            <p>
              Already have an account? 
              <span onClick={()=>navigate('/login')}> Login</span>
            </p>

          </form>

        </div>
      </div>
    </div>
  )
}

export default Signup