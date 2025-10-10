import React from 'react';
import Navbar from '../../Components/Header/Navbar';
import Footer from '../../Components/Footer/Footer';
import { Outlet, useNavigate } from 'react-router';

const Root = () => {
    const navigate = useNavigate();
    return (
        <div>
            <Navbar></Navbar>
            {navigate.state === 'loading' && <LoadingSpinner></LoadingSpinner>}
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Root;