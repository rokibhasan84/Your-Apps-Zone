import React from 'react';
import Bannar from '../../Components/Bannar/Bannar';
import States from '../../Components/States/States';
import { useLoaderData } from 'react-router';
import HomeApps from '../HomeApps/HomeApps';

const Home = () => {
    const data = useLoaderData();
    console.log(data);
    return (
        <>
        <Bannar></Bannar>
        <States></States>
        <HomeApps data={data}></HomeApps>
        
        </>
    );
};


export default Home;