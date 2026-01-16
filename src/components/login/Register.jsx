import React, { useState , useEffect} from 'react'
import '../login/Register.css'
import { useNavigate, NavLink } from "react-router-dom";
import { useFormik } from 'formik';
import * as YUP from 'yup'
import Loader from '../Loader';
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

const Register = () => {

    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate();

    const getAuthanticate = () =>{
        const login = localStorage.getItem('isLoginedIn')
        if(login){
            navigate('/home')
        }
    }

    useEffect(()=>{
        getAuthanticate()
    },[])


    const initialValues = {
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    }

    const registerSchema = YUP.object({
        username: YUP.string().min(3).required('Username is required'),
        email: YUP.string().email().required('Please enter your email'),
        password: YUP.string().min(6).required('Please enter your password'),
        confirmPassword: YUP.string().oneOf([YUP.ref('password'), null], 'Passwords must match')

    })

    const { values, errors, touched, handleBlur, handleSubmit, handleChange } = useFormik({
        initialValues: initialValues,
        validationSchema: registerSchema,
        onSubmit: (values) => {
            setIsLoading(true)
            values = { userId: new Date().getTime().toString(), ...values }
            const localData = JSON.parse(localStorage.getItem('registeredData'))

            setTimeout(() => {
            const regisateredData = localData ? localData : []
            const index = regisateredData.findIndex((val)=>val.email == values.email)
               if(index == -1){
                regisateredData.push(values)

                localStorage.setItem('registeredData', JSON.stringify(regisateredData))
                setIsLoading(false)
                toast.success('User registered successfully', { position: "top-center" })
                navigate('/login')
               }else{
                toast.error('This email already exist', { position: "top-center" })
               }
            }, 500)
        }
    })


    return (
        <>
            <div className='registerContainer'>
                <div className='border border-0 bg-light rounded p-4 w-25'>
                    <form onSubmit={handleSubmit}>
                        <div className='d-flex justify-content-center w-100 text-center'>
                            <h4>REGISTER</h4>
                        </div>
                        <div className="form-outline mb-2">
                            <label className="form-label" >Username</label>
                            <input type="text" name='username' onChange={handleChange} onBlur={handleBlur} value={values.username} className="form-control" />
                            {
                                touched.username && errors.username ? <p className='text-danger'>{errors.username}</p> : null
                            }
                        </div>
                        <div className="form-outline mb-2">
                            <label className="form-label" >Email</label>
                            <input type="email" name='email' onChange={handleChange} onBlur={handleBlur} value={values.email} className="form-control" />
                            {
                                touched.email && errors.email ? <p className='text-danger'>{errors.email}</p> : null
                            }
                        </div>
                        <div className="form-outline mb-1">
                            <label className="form-label" >Password</label>
                            <input type="password" name='password' onChange={handleChange} onBlur={handleBlur} value={values.password} className="form-control" />
                            {
                                touched.password && errors.password ? <p className='text-danger'>{errors.password}</p> : null
                            }
                        </div>
                        <div className="form-outline mb-3">
                            <label className="form-label">Confirm password</label>
                            <input type="password" name='confirmPassword' onChange={handleChange} onBlur={handleBlur} value={values.confirmPassword} className="form-control" />
                            {
                                touched.confirmPassword && errors.confirmPassword ? <p className='text-danger'>{errors.confirmPassword}</p> : null
                            }
                        </div>
                        <div className="d-flex flex-column text-center">
                            <button type="submit" className="btn btn-primary btn-block mb-2  w-100text-center">Register</button>
                            {/*  */}
                            <p className="small fw-bold mt-2 pt-1 mb-0">Already have an account? <NavLink to="/login" href='_blank' >Log In </NavLink></p>
                        </div>
                    </form>
                </div>
            </div>
            <ToastContainer />
        </>

    )
}

export default Register