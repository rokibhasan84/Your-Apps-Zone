import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer} from 'recharts';

const MyChart = (ratings) => {
    const data = ratings;
    return (
        <div className='w-full h-[300px] md:h-[400px] lg:h-[500px] px-4 pb-10'>
            
                <h2 className='text-3xl font-bold text-white text-center mb-5'>User Ratings Distribution</h2>
                <ResponsiveContainer width="100%" height="100%">
            <BarChart width={1000} height={400} data={data.ratings.sort((a,b) => b.count - a.count)} margin={{ top: 20, right: 30, left: 20, bottom: 20 }} layout="vertical">
                <XAxis type="number" stroke='#632EE3' axisLine={false} />
                <YAxis type="category" dataKey="name" stroke='#632EE3' axisLine={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#FF8811"
                barSize={25} />
            </BarChart>
        </ResponsiveContainer>
        </div>

    );
};

export default MyChart;
