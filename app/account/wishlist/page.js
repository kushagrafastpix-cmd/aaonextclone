'use client';
import React from 'react';
import { useWishlist } from "../../Components/WishlistContext"; 
import CorouselPage from '../../Components/Corousel';

export default function WishlistPage() {
  const { wishlist } = useWishlist();

  return (
    <div className='watch-history-container'>
      <h1>Your Wishlist</h1>

      <CorouselPage products={wishlist} />
    </div>
  );
}
