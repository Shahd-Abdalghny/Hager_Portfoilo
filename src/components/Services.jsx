import React from 'react'
import Title from './Title'

const Services = () => {
    return (
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-[80px] md:mt-[150px] mb-20' id='Services'>
            <Title topTitle="Services" description="My Provided" colorDescription="Features" />
            <div className='flex flex-wrap gap-2 justify-center p-6 mt-6'>
                <div className="max-w-sm px-6 py-10  border border-secondary rounded-lg shadow-sm hover:-translate-y-2 active:-translate-y-2 hover:bg-primary active:bg-primary  duration-300 ease-in group">
                    <i class="fa-solid fa-code text-primary group-hover:text-white group-active:text-white text-xl"></i> 
                    <h5 className="mb-2 mt-2 text-2xl font-semibold tracking-tight text-gray-900 group-hover:text-white group-active:text-white ">API Development & Integration</h5>
                    <p className="mb-3 font-normal text-gray-500 group-hover:text-gray-300 group-active:text-gray-300 ">Designing and building secure, scalable RESTful APIs to connect front-end interfaces with databases and third-party services.</p>
                </div>
                <div className="max-w-sm px-6 py-10  border border-secondary rounded-lg shadow-sm hover:-translate-y-2 active:-translate-y-2 hover:bg-primary active:bg-primary  duration-300 ease-in group">
                    <i class="fa-solid fa-code text-primary group-hover:text-white group-active:text-white text-xl"></i>
                    <h5 className="mb-2 mt-2 text-2xl font-semibold tracking-tight text-gray-900 group-hover:text-white group-active:text-white ">Database Design & Management</h5>
                    <p className="mb-3 font-normal text-gray-500 group-hover:text-gray-300 group-active:text-gray-300 ">Creating efficient and well-structured databases, optimizing queries, and ensuring data integrity and high performance.</p>
                </div>
                <div className="max-w-sm px-6 py-10  border border-secondary rounded-lg shadow-sm hover:-translate-y-2 active:-translate-y-2 hover:bg-primary active:bg-primary  duration-300 ease-in group">
                    <i class="fa-solid fa-code text-primary group-hover:text-white group-active:text-white text-xl"></i>
                    <h5 className="mb-2 mt-2 text-2xl font-semibold tracking-tight text-gray-900 group-hover:text-white group-active:text-white ">Authentication & Authorization Systems</h5>
                    <p className="mb-3 font-normal text-gray-500 group-hover:text-gray-300 group-active:text-gray-300 ">Implementing secure user authentication and role-based access control to protect applications and user data.</p>
                </div>
                
            </div>
        </div>
    )
}

export default Services