import React from 'react';
import Link from 'next/link';

function page() {
  const categories = [
    { name: 'Action', link: '/category/action' },
    { name: 'Comedy', link: '/category/comedy' },
    { name: 'Drama', link: '/category/drama' },
    { name: 'Horror', link: '/category/horror' },
    { name: 'Romance', link: '/category/romance' },
    { name: 'Sci-Fi', link: '/category/scifi' },
    { name: 'Thriller', link: '/category/thriller' },
  ];

  return (
    <div className="categoryPage">
      <h1 className="title">Categories</h1>
      <div className="cardContainer">
        {categories.map((category, index) => (
          <Link key={index} href={category.link} passHref>
            <div className="card">
              <h2>{category.name}</h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default page;