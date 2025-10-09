import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import DownloadIcon from '../../assets/icon-downloads.png';
import userImg from '../../assets/Active_users.png';
import reviewImg from '../../assets/icon-review.png';

const AppDetails = () => {
    const {id} = useParams();
    const data = useLoaderData();
    const singleAppData = data.find(app => app.id === parseInt(id));
    const { companyName, image, ratingAvg, downloads, reviews, size } = singleAppData;
    return (
        <div className='bg-[#001931]'>
           <div className="card card-side shadow-sm max-w-[1140px] mx-auto mt-10">
  <figure>
    <img
      src={image}
      alt="" 
      className='w-[400px] h-[300px] object-cover'/>
  </figure>
  <div className="card-body">
    <h2 className="card-title text-[#632EE3]"><span className='text-[#627382]'>Developed by : </span>{companyName}</h2>
    
    <div className='flex gap-10 mt-20'>
        <div className='text-white mb-3'>
                            
    <div className='flex items-center justify-center my-2'>
        <img className='mr-3 w-6' src={DownloadIcon} alt="Download Icon" />
            <h1 className='text-4xl font-bold text-[#0BDF74]'>{downloads}</h1>
    </div>
</div>
<div className='text-white mb-3'>
    <div className='flex items-center justify-center my-2'>
        <img className='mr-3 w-10' src={userImg} alt="User Icon" />
        <h1 className='text-4xl font-bold text-[#0BDF74]'>{reviews}</h1>
        
    </div>
</div>
    <div className='text-white mb-3'>
        <div className='flex items-center justify-center my-2'>
            <img className='mr-3 w-8' src={reviewImg} alt="Review Icon" />
            <h1 className='text-4xl font-bold text-[#0BDF74]'>{ratingAvg}</h1>
            
        </div>
                        </div>
    </div>
    <div className="card-actions justify-start">
      <button className="btn btn-primary bg-[#06a513] text-white font-bold">Install Now ({size} MB)</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default AppDetails;