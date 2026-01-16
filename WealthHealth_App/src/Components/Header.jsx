import React from 'react'
import Logo from '@/Assets/Logo/WealthHealth_Logo.png'
import { NavLink } from 'react-router-dom'

const Header = () => {
    return (
        <header className='header'>
            <NavLink to="/" className="header__app">
                <img className="header__app-logo" src={Logo} alt="WealthHealth Logo" />
                <h2 className="header__app-name">Wealth Health</h2>
            </NavLink>
            <nav className="header__nav">
                <NavLink to="/create-employee" className="header__nav-link">Create Employee</NavLink>
                <NavLink to="/current-employees" className="header__nav-link">Current Employees</NavLink>
            </nav>
        </header>
    )
}

export default Header
