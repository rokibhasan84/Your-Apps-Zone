import React from 'react';

const LoadingSpinner = () => {
    return (
        <div className='flex items-center justify-center h-screen bg-gray-50'>
            <div className='animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid'>
            </div>
            <p className='text-gray-700 ml-3 font-semibold'>Loading...</p>
        </div>
    );
};

export default LoadingSpinner;