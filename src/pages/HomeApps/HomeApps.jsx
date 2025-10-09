import React, { Suspense } from 'react';
import HomeSingleApp from '../HomeSingleApp/HomeSingleApp';

const HomeApps = (data) => {
    return (
        <div>
            <h1>Home Apps</h1>
            <Suspense fallback={<div>Loading...</div>}>
            {
                data.data.map(singleApp=><HomeSingleApp key={singleApp.id} singleApp={singleApp}></HomeSingleApp>)
            }
            </Suspense>
        </div>
    );
};

export default HomeApps;