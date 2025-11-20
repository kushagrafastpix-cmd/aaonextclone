"use client"
import React, { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'

function SearchBar({ onSearch }) {
  const [value, setValue] = useState('')
  const router = useRouter()
  const debounceRef = useRef(null)

  const doSearch = (q) => {
    const trimmed = (q || '').trim()
    if (trimmed) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`)
    } else {
      router.push('/')
    }
    onSearch && onSearch(trimmed)
  }

  const handleInputChange = (e) => {
    const newValue = e.target.value
    setValue(newValue)

    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }
    debounceRef.current = setTimeout(() => {
      doSearch(newValue)
    }, 300)
  }

  return (
    <>
      <input
        type='text'
        placeholder='Search...'
        className='search-bar'
        value={value}
        onChange={handleInputChange}
      />
    </>
  )
}

export default SearchBar;