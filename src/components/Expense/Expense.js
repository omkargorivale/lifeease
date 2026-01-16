import React, { useState, useEffect } from 'react'
import ExpenseList from './ExpenseList'
import ExpenseForm from './ExpenseForm'
import add_icon from '../../Assets/images/add_icon.png'
import cancel_icon from '../../Assets/images/cancel-icon.png'
import Loader from "../Loader";
import { useNavigate } from "react-router-dom";

const Expense = () => {

    const [showAdd, setShowAdd] = useState(false)
    const [expenses, setExpense] = useState(() => {
        const items = JSON.parse(localStorage.getItem('expenses'));
        if (items) {
            return items;
        } else {
            return [];
        }
    })
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate()
    const getAuthanticate = () =>{
        const login = localStorage.getItem('isLoginedIn')
        if(!login){
            navigate('/login')
        }
    }

    useEffect(()=> getAuthanticate(),[])

    const showAddForm = () => {
        const btnVal = !showAdd
        setShowAdd(btnVal)
    }

    const setLoader = (val) => {
        if (val) {
            setIsLoading(true)
        } else {
            setIsLoading(false)
        }
    }

    const onaddExpense = (expense) => {
        setExpense((prevExpense) => {
            return [expense, ...prevExpense]
        })
        setShowAdd(false)
    }

    const onDeleteExpense = (exps) => {
        setExpense(exps)
    }

    useEffect(() => {
        localStorage.setItem('expenses', JSON.stringify(expenses))
    }, [expenses]);

    const noData = () => {
        return (
            <div className="card m-2 d-flex justify-content-center align-items-center text-danger" style={{ height: '200px' }}>
                <div>
                    <h3>No Expenses Found...</h3>
                </div>
            </div>
        )
    }

    return (
        <>
            {
                isLoading ? <Loader /> : ''
            }
            <div className="container bg-light rounded mt-5 w-50 p-3">
                <div className='container bg-primary d-flex justify-content-between align-items-center p-2 rounded-top'>
                    <h4 className='text-white ms-3'>{showAdd ? 'Add Expense' : 'Expenses'}</h4>
                   
                    <button type="button" onClick={showAddForm} className={`btn  ${showAdd ? 'btn-danger' : ' btn-light'} h-25 text-center me-3`}>
                        <img width="20" height="20" className='mb-1' src={showAdd ? cancel_icon : add_icon} alt="add" /> {
                            showAdd ? 'Cancel' : 'Add Expense'
                        }
                    </button>
                </div >
                {!showAdd ? (expenses && expenses.length > 0 ? <ExpenseList onDeleteExpense={onDeleteExpense} setLoader={setLoader} expenses={expenses} /> : noData()) : <ExpenseForm setLoader={setLoader} onAddExpense={onaddExpense} />}
                

            </div>
        </>
    )
}

export default Expense
