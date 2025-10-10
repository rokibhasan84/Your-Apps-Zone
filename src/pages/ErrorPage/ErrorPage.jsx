import React, { Suspense } from 'react';
import errorImg from '../../assets/error-404.png'
import { Link } from 'react-router';
import Navbar from '../../Components/Header/Navbar';

const ErrorPage = () => {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <div className='flex flex-col items-center justify-center min-h-screen'>
            <img src={errorImg} alt="Error 404" />
            <h2 className='text-xl md:text-3xl font-bold my-3'>Oops, page not found</h2>
            <p className='font-bold mb-4 text-[#627382]'>The page you are looking for does not exist or has been moved.</p>
            <Link to="/">
                <button className="btn btn-primary outline-none bg-gradient-to-r from-[#4e0fe0] to-[#955de4] text-white font-bold ">Go to Home</button>
            </Link>
        </div>
        </Suspense>
    );
};

export default ErrorPage;