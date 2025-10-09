import React from 'react';
import downloadImg from '../../assets/icon-downloads.png'
import ratingImg from '../../assets/icon-ratings.png'


const AllApp = ({ app }) => {
    const { title, image, ratingAvg, downloads, companyName } = app;
    return (
        <div>
                <div className="card bg-base-100 shadow-sm w-65 mx-auto h-full">
          <figure>
            <img
              src={image}
              alt="Shoes"
              className='p-3 rounded-2xl h-[200px]' />
          </figure>
          <div className="card-body">
            <h2 className="text-center font-bold text-lg mb-5">
              {`${companyName}: ${title}`}
            </h2>
           
            <div className="card-actions justify-between items-center h-full">
              <div className="badge bg-[#D9D9D9] text-[#00D390] font-bold py-4 flex items-center"><img className='w-4 h-4' src={downloadImg} alt="" />{downloads}</div>
              <div className="badge bg-[#FFF0E1] text-[#FF8811] font-bold py-4 flex items-center"><img className='w-4 h-4' src={ratingImg} alt="" />{ratingAvg}</div>
            </div>
          </div>
        </div>
                </div>
    );
};

export default AllApp;