"use client"
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import logo from '../../public/logofinal.png'
import SearchBar from './SearchBar'
import ProfileSection from './Profile'
import { BiCategory } from "react-icons/bi";


function Navbar({ onSearch }) {
    const [open, setOpen] = useState(false)

    return (
        <header className='navbar'>
            <div className="nav-inner">
                <div className="logo-wrap">
                    <Image src={logo} alt='LOGO' className='logo' />
                </div>

                <button
                    className="nav-toggle"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    aria-expanded={open}
                    onClick={() => setOpen((s) => !s)}
                >
                    <span className="bar" />
                    <span className="bar" />
                    <span className="bar" />
                </button>

                <nav className={`nav-menu ${open ? 'open' : ''}`}>
                    <ul>
                        <li><Link href="/">HOME</Link></li>
                        <li><Link href="/movie">MOVIES</Link></li>
                        <li><Link href="/series">SERIES</Link></li>
                        <li><Link href="/songs">SONGS</Link></li>
                        <li className='search-item'>
                            <SearchBar onSearch={onSearch} />
                        </li>
                        <li title='Categories'><Link href="/category"><BiCategory size={27} /> </Link></li>
                        <li>
                            <ProfileSection />
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Navbar
