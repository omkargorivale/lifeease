import React, { useEffect, useRef, useState } from 'react'
import '../login/Login.css'
import { useNavigate, NavLink } from "react-router-dom";
import { useFormik } from 'formik';
import * as YUP from 'yup'
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

const Login = ({ setUserLogin }) => {
    const navigate = useNavigate()
    const inputRef = useRef(null)

    const initialValues = {
        email: '',
        password: ''
    }

    const getAuthanticate = () =>{
        const login = localStorage.getItem('isLoginedIn')
        if(login){
            navigate('/home')
        }
    }

    useEffect(()=>{
        console.log('123')
        getAuthanticate()
    },[])

    const loginSchema = YUP.object({
        email: YUP.string().email().required('Please enter your email'),
        password: YUP.string().min(6).required('Please enter your password')
    })

    const { values, errors, touched, handleBlur, handleSubmit, handleChange } = useFormik({
        initialValues: initialValues,
        validationSchema: loginSchema,
        onSubmit: (values) => {
            console.log(values)
            const registerData = JSON.parse(localStorage.getItem('registeredData'))

            if(!registerData){
                toast('Please Register First', { position: "top-center" })
                return
            }

            const index = registerData.findIndex(val => val.email === values.email && val.password === values.password)
            console.log(index)
            setTimeout(() => {
                if (index == -1) {
                    toast.error('Invalid Email or Password', { position: "top-center" })
                } else {
                    localStorage.setItem('userInfo',JSON.stringify(registerData[index]))
                    localStorage.setItem('isLoginedIn', true)

                    console.log('login')
                    setUserLogin(true)
                    navigate('/')
                    toast('Login success', { position: "top-center" })
                }
            }, 500)


        }
    })


    const showPasswordHandler = () => {
        let type = inputRef.current.type
        if (type === 'password') {
            inputRef.current.type = 'text'
        }

        if (type === 'text') {
            inputRef.current.type = 'password'
        }
    }
    return (

        <>
            <div className='formContainer '>
                <div className='border border-0 bg-light rounded p-4 w-25'>
                    <form onSubmit={handleSubmit}>
                        <div className='d-flex justify-content-center w-100 text-center mb-4'>
                            <h4>LOGIN</h4>
                        </div>
                        <div className="form-outline mb-4 ">
                            <label className="form-label" htmlFor="form2Example1">Email address</label>
                            <input type="email" name='email' onChange={handleChange} onBlur={handleBlur} value={values.email} className="form-control" />
                            {
                                touched.email && errors.email ? <p className='text-danger'>{errors.email}</p> : null
                            }
                        </div>
                        <div className="form-outline mb-4">
                            <label className="form-label" htmlFor="form2Example2">Password</label>
                            <input type="password" ref={inputRef} name='password' onChange={handleChange} onBlur={handleBlur} value={values.password} id="form2Example2" className="form-control" />
                            {
                                touched.password && errors.password ? <p className='text-danger'>{errors.password}</p> : null
                            }
                        </div>
                        <div className="form-outline mb-4">
                            <div className="form-check">
                                <input className="form-check-input" onChange={showPasswordHandler} type="checkbox" />
                                <label className="form-check-label"  >Show Password</label>
                            </div>
                        </div>
                        <div className="d-flex flex-column text-center">
                            <button type="submit" className="btn btn-primary btn-block mb-4  w-100text-center">Log In</button>
                           <p className="small fw-bold mt-2 pt-1 mb-0">Don't have an account? <NavLink to="/register" href='_blank' >Register</NavLink></p>
                        </div>
                    </form>
                </div>
            </div>
            <ToastContainer />
        </>

    )
}

export default Login