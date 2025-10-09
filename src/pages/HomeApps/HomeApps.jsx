import React, { Suspense } from 'react';
import HomeSingleApp from '../HomeSingleApp/HomeSingleApp';
import { Link } from 'react-router';

const HomeApps = (data) => {
    return (
        <div className='my-8 max-w-[1140px] mx-auto'>
             <div className='text-center my-8'>
                <h1 className='text-3xl font-bold mb-2'>Trending Apps</h1>
            <p className='text-[#627382]'>Discover the latest and most popular apps that are making waves in the digital world.</p>
             </div>
            <Suspense fallback={<div>Loading...</div>}>
            <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mx-4 mb-8'>
                {
                    data.data.map(app=><HomeSingleApp
                    key={app.id}
                    app={app}
                    ></HomeSingleApp>)
                }
            </div>
            </Suspense>
            <div className='text-center'>
                <Link to="/apps" className='btn btn-primary'>See All Apps</Link>
            </div>
        </div>
    );
};

export default HomeApps;