"use client";
import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CorouselPage({ products = [], category}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const carouselRef = useRef(null);

  if (!products || products.length === 0) {
    return (
      <div className="carousel-page">
        <h2 className="carousel-title">No Movies Found</h2>
      </div>
    );
  }

  const handleNext = () => {
    if (!carouselRef.current) return;

    const itemWidth = carouselRef.current.offsetWidth / 5 + 16;
    const maxIndex = products.length - 5;

    if (currentIndex < maxIndex) {
      setCurrentIndex((prev) => prev + 1);
      carouselRef.current.style.transform = `translateX(-${
        (currentIndex + 1) * itemWidth
      }px)`;
    }
  };

  const handlePrev = () => {
    if (!carouselRef.current) return;

    const itemWidth = carouselRef.current.offsetWidth / 5;

    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      carouselRef.current.style.transform = `translateX(-${
        (currentIndex - 1) * itemWidth
      }px)`;
    }
  };

  return (
    <div className="carousel-page">
      <h2 className="carousel-title">{category}</h2>

      <div
        className="carousel-container"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {isHovered && currentIndex > 0 && (
          <button className="nav-button nav-button-left" onClick={handlePrev}>
            <ChevronLeft size={24} />
          </button>
        )}

        {isHovered && currentIndex < products.length - 5 && (
          <button className="nav-button nav-button-right" onClick={handleNext}>
            <ChevronRight size={24} />
          </button>
        )}

        <div className="carousel-wrapper">
          <div ref={carouselRef} className="carousel-track">
            {products.map((product, idx) => (
              <div
                className="carousel-item"
                key={product?.id != null ? `${product.id}-${idx}` : `product-${idx}`}
              >
                {/* movies page pe jaraha hai */}
                <Link href={`/movies/${encodeURIComponent(product.title)}`} style={{ textDecoration: 'none' }}>
                  <div className="movie-card" style={{ cursor: 'pointer' }}>
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="movie-image"
                    />
                    <div className="movie-overlay">
                      <div className="movie-info">
                        <h3 className="movie-title">{product.title}</h3>
                        <p className="movie-price">${product.price}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
