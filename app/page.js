import React from 'react';
import { Carousel } from 'antd';
import Image from 'next/image';
import banner from '../public/banimg.jpg';
import CorouselPage from './Components/Corousel';

const contentStyle = {
  margin: 0,
  height: '270px',
  color: '#fff',
  lineHeight: 'normal',
  textAlign: 'center',
  background: '#364d79',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const category = ['Upcoming','Trending Now','Action','Drama'];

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

export default async function App() {
  const carts = await fetchCartsData();
  return (
    <>
      <div className='main-banner'>
      <Carousel arrows infinite={false}>
        <div>
          <h3 style={contentStyle}>
            <Image
              src={banner}
              alt="Banner 1"
              width={1500}
              height={400}
            />
          </h3>
        </div>
        <div>
          <h3 style={contentStyle}>
            <Image
              src={banner}
              alt="Banner 1"
              width={1500}
              height={400}
            />
          </h3>
        </div>
        <div>
          <h3 style={contentStyle}>
            <Image
              src={banner}
              alt="Banner 1"
              width={1500}
              height={400}
            />
          </h3>
        </div>
        <div>
          <h3 style={contentStyle}>
            <Image
              src={banner}
              alt="Banner 1"
              width={1500}
              height={400}
            />
          </h3>
        </div>
        <div>
          <h3 style={contentStyle}>
            <Image
              src={banner}
              alt="Banner 1"
              width={1500}
              height={400}
            />
          </h3>
        </div>
        <div>
          <h3 style={contentStyle}>
            <Image
              src={banner}
              alt="Banner 1"
              width={1500}
              height={400}
            />
          </h3>
        </div>
        <div>
          <h3 style={contentStyle}>
            <Image
              src={banner}
              alt="Banner 1"
              width={1500}
              height={400}
            />
          </h3>
        </div>
        <div>
          <h3 style={contentStyle}>
            <Image
              src={banner}
              alt="Banner 1"
              width={1500}
              height={400}
            />
          </h3>
        </div>
      </Carousel>
    </div>
    <br />
    <div className='main-content'>
      <div className='section-heading'>
        <CorouselPage products={carts[4]?.products || []} category={category[0]}/>
      </div>
      <div className='section-heading'>
        <CorouselPage products={carts[10]?.products || []} category={category[1]} />
      </div>
      <div className='section-heading'>
        <CorouselPage products={carts[13]?.products || []} category={category[2]} />
      </div>
      <div className='section-heading'>
        <CorouselPage products={carts[17]?.products || []} category={category[3]} />
      </div>
    </div>
  </>
  );
}
