import React from 'react';
import AllApps from '../AllApps/AllApps';
import { useLoaderData } from 'react-router';

const Apps = () => {
    const appsData = useLoaderData();
    console.log(appsData);        
    return (
        <div>
            <AllApps appsData={appsData}></AllApps>
        </div>
    );
};

export default Apps;