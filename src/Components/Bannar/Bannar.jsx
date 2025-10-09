import React from 'react';
import { Link } from 'react-router';
import Playstore from '../../assets/Group.png'
import AppStore from '../../assets/fi_5977575.png'
import HeroImg from '../../assets/hero.png'

const Bannar = () => {
    return (
        <>
        
        
         <div className='bg-gray-100 '>
            <div className='max-w-[1140px] mx-auto text-center flex flex-col'>
            <h1 className='pt-15 text-4xl font-bold '>We build <br /><span className='text-[#7708ed]'>Productive</span> Apps</h1>
               <p className='text-[#627382] mt-4' >At <strong>Your Apps Zone</strong> we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br /> Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
                <div className='my-5'>
                   <a href='https://play.google.com/store' className='btn font-bold gap-2 p-6 mr-4'><img src={Playstore} alt="" /> Google Play</a>
                  <a href='https://www.apple.com/app-store/' className='btn font-bold gap-2 p-6 '><img src={AppStore} alt="" /> App Store</a>
          </div>
              <img className='w-125 mx-auto' src={HeroImg} alt="" />
          </div>
        </div>
        </>
    );
};

export default Bannar;