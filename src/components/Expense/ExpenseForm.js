import React, { useState } from 'react'
import {ToastContainer, toast} from 'react-toastify';
const ExpenseForm = ({onAddExpense,setLoader}) => {
    const [dateValue, setDateValue] = useState()
    const [discription, setDiscription] = useState()
    const [amount, setAmount] = useState()

    const handleDateInput = (eve) => {    
        console.log(eve.target.value) 
        setDateValue(eve.target.value)
    }

    const handleDiscrInput = (eve) => {
        let dics = eve.target.value
        if(dics){
            
        }
        setDiscription(eve.target.value)
    }

    const handleAmountInput = (eve) => {

        setAmount(eve.target.value)
    }
    const formSubmit = (e) => {
        e.preventDefault()
        setLoader(true)
        const  newExpense = {
            date: dateValue,
            discription: discription,
            amount: amount,
            id:new Date().getTime().toString()
        }
        console.log(newExpense)
        onAddExpense(newExpense)
       setTimeout(()=> setLoader(false),500)
    }

    return (
        <>
        
            <div style={{ maxHeight: '500px' }} className='d-flex justify-content-center align-items-center'>
                <div className='container w-50 border bg-white mt-4 rounded mb-2'>
                    <form onSubmit={formSubmit} className='p-4' >
                        <div className="mb-3" data-provide="datepicker">
                            <label className="form-label">Date</label>
                            <input type="date" onChange={handleDateInput} className="form-control" />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Amout</label>
                            <input type="number" onChange={handleAmountInput} className="form-control" />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Description</label>
                            <input type="text" onChange={handleDiscrInput} className="form-control" id="exampleInputPassword1" />
                        </div>
                        <button type="submit" className="btn btn-primary">Submit</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default ExpenseForm
