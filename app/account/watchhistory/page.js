'use client';
import React from 'react';
import { useWatchHistory } from "../../Components/WatchHistoryContext"; 
import CorouselPage from '../../Components/Corousel';

export default function WishlistPage() {
  const { watchHistory } = useWatchHistory();
  
  return (
    <div className='watch-history-container'>
      <h1>Your Watch History</h1>
      <CorouselPage products={watchHistory} />
    </div>
  );
}
