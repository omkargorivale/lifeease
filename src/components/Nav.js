import React from 'react'
import { NavLink } from 'react-router-dom'

const Nav = () => {
    return (
            <div className="collapse navbar-collapse" id="primaryNav">
                <ul className="navbar-nav nav-underline fw-semibold gap-3 ms-auto">
                    <li className="nav-item">
                        <NavLink to="/" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Home</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/expenses" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Expense Tracker</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/weather" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Weather Report</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/hexa" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Hexa Color Generator</NavLink>
                    </li>
                </ul>
            </div>
    )

}

export default Nav