import React from 'react';
import errorImg from '../../assets/error-404.png'

const ErrorPage = () => {
    return (
        <div>
            <img src={errorImg} alt="Error 404" />
        </div>
    );
};

export default ErrorPage;