import React from 'react';
import CorouselPage from '../../Components/Corousel';
import ImageOverlay from '../../Components/ImageOverlay';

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


async function page({ params }) {
    const resolvedParams = await params;
    const carts = await fetchCartsData();
    const moviesNameParam = resolvedParams?.moviesName || '';
    const decodedTitle = decodeURIComponent(moviesNameParam);
    return (
        <>
            <div className='movie-banner'>
                <ImageOverlay
                    src="/banimg.jpg"
                    alt="Banner"
                    text={decodedTitle}
                />
            </div>

            <div className='movie-details' style={{ color: 'white', margin: '40px', maxWidth: '60%' }}>
                <div style={{ marginBottom: '20px' }}>
                    <p>Manaska, a journey within oneself, is a cinematic masterpiece that takes the audience on a thought-provoking and emotional ride. The movie tells the story of a man who is struggling to come to terms with his inner demons while navigating through the complexities of society.</p>
                </div>
                <div>
                    <span style={{ fontStyle: 'italic', color: '#918f8fff' }}>Actors:</span>
                    <span style={{ marginLeft: '20px' }}>Sushant Singh, Sidharth Malhotra, Jenifer Fernandes</span>
                </div>
                <div>
                    <span style={{ fontStyle: 'italic', color: '#918f8fff' }}>Producer:</span>
                    <span style={{ marginLeft: '20px' }}>Kushagra Agrawal</span>
                </div>
                <div>
                    <span style={{ fontStyle: 'italic', color: '#918f8fff' }}>Director:</span>
                    <span style={{ marginLeft: '20px' }}>Rajmaouli S</span>
                </div>
            </div>

            <div className='more-like-this' style={{ color: 'white', margin: '30px' }}>
                <h2>More Like This</h2>
                <CorouselPage products={carts[4]?.products || []} />
            </div>
        </>
    );
}

export default page;
