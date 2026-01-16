import React, { useState } from 'react'
import delete_icon from '../../Assets/images/delete.png'
import { ToastContainer, toast } from 'react-toastify';

const ExpenseList = ({ expenses, onDeleteExpense, setLoader }) => {

    const [expensesList, setExpenses] = useState(expenses)
    const [totalExpense, setTotalExpense] = useState(0)
    const [filter, setFilter] = useState('')

    const deleteExpense = (id) => {
        const FilterExpenses = expensesList.filter((expe) => expe.id !== id)
        setExpenses(FilterExpenses)
        onDeleteExpense(FilterExpenses)
    }


    const handleFilter = (event) => {
        const date = event.target.value
        console.log(date)
        if (date) {

            setFilter(date)
        } else {

            setFilter('')
        }
    }
    const applyFilter = () => {
        if (filter) {
            setLoader(true)
            setTimeout(() => {
                const expenseItems = JSON.parse(localStorage.getItem('expenses'))
                const filteredData = expenseItems.filter((exp) => {
                    let expDate = new Date(exp.date)
                    let filterDate = new Date(filter).toUTCString().slice(5, 16)
                    let newFilterExpDate = new Date(filterDate)

                    if (expDate.getDate() === newFilterExpDate.getDate() && expDate.getMonth() === newFilterExpDate.getMonth() && expDate.getFullYear() === newFilterExpDate.getFullYear()) {
                        return (exp)
                    }

                })
                let totalExp = filteredData.reduce((acc, cur) => acc + parseInt(cur.amount), 0)
                setTotalExpense(totalExp)
                setExpenses(filteredData)
                setLoader(false)
            }, 1000)
        } else {
            //alert
            const notify = () => {
                toast('Please Select Date')
            }

            notify()
        }
    }
    const clearFilter = () => {
        if (filter) {
            setLoader(true)
            setTimeout(() => {
                const expenseItems = JSON.parse(localStorage.getItem('expenses'))
                setTotalExpense(0)
                setExpenses(expenseItems)
                setFilter('')
                setLoader(false)
            }, 500)
        } else {
            return false
        }
    }
    return (
        <>
            <div className='d-flex justify-content-between text-center align-items-center border rounded mt-2 ps-5 pe-5' style={{ height: '40px' }}>
                <div className='mt-3'>
                    <p className='fw-medium  text-center'>Filter By Date</p>
                </div>
                <div className='mt-4'>
                    <div className='d-flex mb-4'>
                        <input type="date" value={filter} onChange={handleFilter} className='rounded h-25' />
                        <button className='rounded ms-2  bg-primary text-white mb-1' style={btnStyle} onClick={applyFilter}>Apply</button>
                        <button className='rounded ms-2 text-secondary mb-1' style={btnStyle} onClick={clearFilter}>Cancel</button>

                    </div>
                </div>
            </div>
            <div className='p-1'>
                <div className='d-flex justify-content-between text-center align-items-center border rounded ps-5 pe-5 bg-info-subtle '>
                    <h5 className='ms-4 fs-6 mt-1'>Date</h5>
                    <h5 className='fs-6 ms-2 mt-1'>Description</h5>
                    <h5 className='fs-6 mt-1'>Expense</h5>
                    <h5 className='fs-6 me-4 mt-1'></h5>
                </div>
            </div>

            <div className='pe-3 ps-3 mt-2'>
                <div style={{ maxHeight: '320px' }} className="list-group overflow-auto shadow p-2 " data-bs-spy="scroll" data-bs-smooth-scroll="true"  >

                    {
                        expensesList && expensesList.map((expense, index) => {
                            return (
                                <div className="card m-2" key={expense.id}>
                                    <div className="card-body d-flex justify-content-evenly text-center align-items-center bg-dark-subtle">
                                        <div className='text center ms-2 w-25 mt-2'>
                                            <p className='fw-medium fs-6'>
                                                {new Date(expense.date).toUTCString().slice(5, 16)}
                                            </p>
                                        </div>
                                        <div className='w-50 mt-2'>
                                            <p className='fw-medium fs-6'>{expense.discription}</p>
                                        </div>
                                        <div className='w-25 mt-2'>
                                            <p className='fw-medium fs-6'> &#8377; {expense.amount}</p>
                                        </div>
                                        <div className='w-25 mb-1 '>
                                            <i className='' >
                                                <img src={delete_icon} onClick={() => deleteExpense(expense.id)} alt="Delete Expense" />
                                            </i>
                                        </div>
                                    </div>
                                </div>

                            )
                        })
                    }
                    {
                        filter && expensesList.length == 0 && <div className='d-flex justify-content-center align-items-center text-center mt-3'>
                            <p className='text-center fw-medium '>No Expense Found on {new Date(filter).toUTCString().slice(5, 16)}</p>
                        </div>
                    }
                </div>
            </div>
            {
                totalExpense > 0 ? (<div className='d-flex justify-content-center align-items-center text-center mt-3'>
                    <p className='text-center fw-medium '>You spent total &#8377;{totalExpense} on {new Date(filter).toUTCString().slice(5, 16)}</p>
                </div>) : ''
            }

            <ToastContainer />

        </>
    )
}

const btnStyle = {
    height: '25px',
    fontSize: '12px',
}

export default ExpenseList
