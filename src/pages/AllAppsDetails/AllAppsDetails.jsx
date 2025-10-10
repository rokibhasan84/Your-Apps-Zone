import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import DownloadIcon from '../../assets/icon-downloads.png';
import userImg from '../../assets/Active_users.png';
import reviewImg from '../../assets/icon-review.png';
import MyChart from '../../Components/MyChart/MyChart';

const AllAppsDetails = () => {
        const {id} = useParams();
    const data = useLoaderData();
    const singleAppData = data.find(app => app.id === parseInt(id));
    const { companyName, image, ratingAvg, downloads, reviews, size, ratings, description } = singleAppData;
    return (
        <div className='bg-[#001931]'>
            <div className='max-w-[940px] mx-auto pt-15'>
                    <div className='flex flex-col md:flex-row gap-10 '>

                        <div className=''>
                            <img src={image} alt="" className='ml-1.5 rounded-xl' />
                        </div>
                        <div className='relative flex flex-col justify-between'>
                            <h2 className="card-title text-[#632EE3] mt-15 ml-4"><span className='text-[#627382]'>Developed by : </span>{companyName}</h2>
                            <div className='flex flex-col md:flex-row items-center gap-1 md:gap-10'>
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
                <div className="card-actions justify-center md:justify-start mb-3">
              <button className="btn btn-primary bg-[#06a513] text-white font-bold ">Install Now ({size} MB)</button>
            </div>
                </div>
                    </div>

                <div className='pt-15'>
                <MyChart ratings={ratings}></MyChart>
            </div>
            <div className='py-15 px-5'>
            <p className='text-white font-bold text-2xl'>{description}</p>
            </div>

                    </div>
                        </div>
    );
};

export default AllAppsDetails;