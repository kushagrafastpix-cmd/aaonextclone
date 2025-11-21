"use client"
import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import CorouselPage from '../Components/Corousel'

function SearchPage() {
  const searchParams = useSearchParams()
  const q = (searchParams?.get('q') || '').trim()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)

  const [baseProducts, setBaseProducts] = useState(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetch('https://dummyjson.com/carts')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch carts')
        return res.json()
      })
      .then((data) => {
        if (!mounted) return
        const carts = data.carts || []
        const indices = [4, 10, 13, 17]
        const products = indices.flatMap((i) => carts[i]?.products || [])
        setBaseProducts(products)
      })
      .catch((err) => {
        console.error('Error fetching carts:', err)
        setBaseProducts([])
      })
      .finally(() => setLoading(false))

    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    if (!q) {
      setProducts([])
      return
    }
    if (!baseProducts) {
      setProducts([])
      return
    }

    setLoading(true)
    const matched = baseProducts.filter((p) =>
      p.title && p.title.toLowerCase().includes(q.toLowerCase())
    )
    setProducts(matched)
    setLoading(false)
  }, [q, baseProducts])

  return (
    <div style={{ padding: 24 }}>
      {q ? (
        <>
          {/* <h2>Search results for "{q}"</h2>
          <p style={{ marginTop: 8 }}>
            {loading ? 'Loading...' : `Found ${products.length} result(s).`}
          </p> */}
          {products.length > 0 ? (
            <div style={{ marginTop: 16 }}>
              <CorouselPage products={products} category={`Results (${products.length})`} />
            </div>
          ) : (
            !loading && (
              <div style={{ marginTop: 32, padding: '40px 20px', textAlign: 'center' }}>
                <p style={{ color: '#666' , fontWeight: 'bold'}}>No Results Found. Try searching for something else</p>
              </div>
            )
          )}
        </>
      ) : (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <h2>Search Products</h2>
          <p style={{ color: '#666' }}>Use the search bar to find products</p>
        </div>
      )}
    </div>
  )
}

export default SearchPage
