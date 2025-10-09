import React from 'react';
import DownloadIcon from '../../assets/icon-downloads.png'
import reviewImg from '../../assets/icon-review.png'
import userImg from '../../assets/Active_users.png'

const States = () => {
    return (
        <div className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] py-8'>
            <div className='text-center text-xl md:text-3xl text-white font-bold'><h1>Trusted by Millions, Built for You</h1></div>
            <div className='max-w-[1140px] mx-auto text-center flex flex-col md:flex-row justify-around my-6'>
                <div className='text-white mb-3'>
                    <p>Total Downloads</p>
                    <div className='flex items-center justify-center my-2'><h1 className='text-4xl font-bold text-[#0BDF74]'>4.8M+</h1>
                    <img className='ml-8' src={DownloadIcon} alt="Download Icon" />
                    </div>
                    <p className='text-lg'>21% more than last month</p>
                </div>
                <div className='text-white mb-3'>
                    <p>Active Users</p>
                    <div className='flex items-center justify-center my-2'><h1 className='text-4xl font-bold text-[#0BDF74]'>1.2M+</h1>
                    <img className='ml-8 w-10' src={userImg} alt="User Icon" />
                    </div>
                    <p className='text-lg'>31% more than last month</p>
                </div>
                <div className='text-white mb-3'>
                    <p className='text-lg'>5 Star Reviews</p>
                    <div className='flex items-center justify-center my-2'><h1 className='text-4xl font-bold text-[#0BDF74]'>3.5M+</h1>
                    <img className='ml-8' src={reviewImg} alt="Review Icon" />
                    </div>
                    <p className='text-lg'>46% more than last month</p>
                </div>
            </div>
        </div>

    );
};

export default States;