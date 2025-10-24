import React from 'react'
import Title from './Title'



const projects = [
  {
   
    title: "E-Commerce API",
    description: "Developed a RESTful API for an online store with product management, authentication, cart, and order tracking. Integrated Stripe for payments and ensured secure communication using Laravel Sanctum.",
    skills: ["Laravel", "PHP", "MySQL", "Stripe"]
  },
  {
    
    title: "Blog Management System",
    description: "Created a blog management platform where users can create, edit, and delete posts. Included a clean and modern admin dashboard for content management.",
    skills: ["Laravel", "PHP", "MySQL"]
  },

  {
   
    title: "Online Course Platform (LMS)",
    description: "Built an e-learning system where instructors can upload courses and students can enroll, watch lessons, and track progress. Included reviews, email notifications, and an analytics dashboard.",
    skills: ["Laravel", "PHP", "MySQL", "Chart.js","Blade"]
  },
  

]
const Projects = () => {
  return (
    <div className='bg-gray-50 py-24 mt-[80px] md:mt-[150px] mb-20' id='Projects'>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <Title topTitle="My Portfolio" description="My Latest" colorDescription="Projects" />
        <div className="flex flex-wrap gap-3 gap-y-5 mt-10 justify-center">
          {
            projects.map((project, i) => {
              return (

                <div className="max-w-sm bg-white rounded-lg shadow-sm  duration-300 ease-in hover:-translate-y-2 active:-translate-y-2" key={i}>
                  <div className="p-5">
                    <h5 className="mb-2 text-2xl font-semibold tracking-tight text-gray-800 ">{project.title}</h5>
                    <p className="mb-3 font-normal text-gray-700 "> {project.description}</p>
                    <div className='flex gap-1 items-center pb-5'>
                      {project.skills.map((s, index) => (
                        <span key={index} className='bg-gray-400 rounded-3xl px-1.5 text-white text-base'>{s}</span>
                      ))}
                    </div>
                    
                  </div>
                </div>
              )
            })
          }


        </div>

      </div>
    </div>
  )
}

export default Projects