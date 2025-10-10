import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../pages/Root/Root';
import ErrorPage from '../pages/ErrorPage/ErrorPage';
import Home from '../pages/Home/Home';
import Apps from '../pages/Apps/Apps';
import AppDetails from '../pages/AppDetails/AppDetails';
import AllAppsDetails from '../pages/AllAppsDetails/AllAppsDetails';
import Installation from '../pages/Installation/Installation';

export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    errorElement:<ErrorPage></ErrorPage>,
    children:[
        {
            index:true,
            loader:()=>fetch('/HomepageData.json'),
            path:'/',
            Component:Home,
        },
        {
          path:'/apps',
          loader:()=>fetch('/apps_detailed.json'),
          Component:Apps,
        },
        {
          path:'/appDetails/:id',
          loader:()=>fetch('/HomepageData.json'),
          Component:AppDetails,
        },
        {
          path:'/allAppsDetails/:id',
          loader:()=>fetch('/apps_detailed.json'),
          Component:AllAppsDetails,
        },
        {
          path:'/installation',
          Component:Installation,
        }
        
    ]
  },
]);