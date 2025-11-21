import React from 'react'
import CorouselPage from '../../Components/Corousel';

async function fetchCartsData() {
    try {
        const response = await fetch('https://dummyjson.com/carts', {
            next: { revalidate: 60 },
        });
        if (!response.ok) throw new Error('Failed to fetch carts');
        const data = await response.json();
        return data.carts || [];
    } catch (error) {
        console.error('Error fetching carts:', error);
        return [];
    }
}

async function page() {
  const carts = await fetchCartsData();
  return (
   <>
    <div className='watch-history-container'>
      <h1>Thriller Movies</h1>
      <CorouselPage products={carts[17]?.products || []}/>
    </div>
    </>
  )
}

export default page