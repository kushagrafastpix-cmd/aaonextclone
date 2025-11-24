'use client';
import Image from 'next/image';
import { useState, useRef } from 'react';
import mediaJSON from '../../public/data.js';
import { useWishlist } from "./WishlistContext";
import { useWatchHistory } from "./WatchHistoryContext";

// from movies[movie]
const ImageOverlay = ({ src, alt, text }) => {
  const { addToWishlist } = useWishlist();
  const { addToWatchHistory } = useWatchHistory();
  const [showPlayer, setShowPlayer] = useState(false);
  const [videoSrc, setVideoSrc] = useState('');
  const videoRef = useRef(null);


  const handleWishlist = () => {
    const item = {
      id: Date.now(),
      title: text,
      thumbnail: src,
      price: 0
    };

    addToWishlist(item);
    alert("Added to wishlist!");
  };

  const handlePlay = () => {
    try {
      const item = {
        id: Date.now(),
        title: text,
        thumbnail: src,
        price: 0
      };

      addToWatchHistory(item);

      const firstVideo = mediaJSON?.categories?.[0]?.videos?.[0];
      const srcUrl = firstVideo?.sources?.[0] || '';
      if (srcUrl) {
        setVideoSrc(srcUrl);
        setShowPlayer(true);
      } else {
        console.warn('No video source found in mediaJSON');
      }
    } catch (e) {
      console.error('Error selecting video source', e);
    }
  };

  const handleClose = () => {
    if (videoRef.current) {
      try {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      } catch (e) {
        console.error('Error pausing video', e);
      }
    }
    setShowPlayer(false);
    setVideoSrc('');
  };

  return (
    <div className="image-container">
      <Image
        src={src}
        alt={alt}
        width={1500}
        height={450}
      />
      <div className="overlay-content">
        <p className="overlay-text">{text}</p>
        <div className='overlay-inner-text'> 2024 •U •Drama •166 min</div>
        <button className="overlay-button" onClick={handlePlay}>
          Play
        </button>
        <button title='Add To Wishlist' className="overlay-button-2" onClick={handleWishlist}>
          +
        </button>
      </div>

      {showPlayer && (
        <div className="video-modal">
          <div className="video-modal-content">
            <button className="close-button" onClick={handleClose}>Close</button>
            <video
              ref={videoRef}
              src={videoSrc}
              controls
              autoPlay
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        </div>
      )}
    </div>
  );
};


export default ImageOverlay;