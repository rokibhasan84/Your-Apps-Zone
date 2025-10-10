import React, { Suspense } from 'react';
import AllApp from '../AllApp/AllApp';
import { CiSearch } from "react-icons/ci";

const AllApps = (appsData) => {
    return (
        <div>
           <div className='text-center my-8'>
                <h1 className='text-3xl font-bold mb-2'>Our All Applications</h1>
            <p className='text-[#627382]'>
Discover our extensive collection of applications designed to enhance your digital experience. 
            </p>
             </div>
             <div className='flex justify-between items-center max-w-[1140px] mx-auto mb-4 px-4'>
                <div className="totalApps">{`(${appsData.appsData.length})`} Apps Found</div>
                <div className="appSearchBox relative">
                    <span className='absolute top-1/2 left-3 -translate-y-1/2 text-gray-400'><CiSearch /></span>
                    <input type="text" name="appSearch" id="appSearch" placeholder=' Search Your App' className=' relative input border border-gray-300 focus:outline-none max-w-xs pl-10' />
                </div>
             </div>
           <Suspense fallback={<div>Loading...</div>}>
            <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 mb-8 max-w-[1140px] mx-auto'>
                {
                appsData.appsData.map(app=><AllApp key={app.id} app={app} />)
            }
            </div>
           </Suspense>
        </div>
    );
};

export default AllApps;