import React from 'react'
import Profile from './Profile'
import Users from '../assets/users.json'

const Home = () => {



  return (

        <section className='flex flex-col gap-4 py-4 w-full h-[700px]'>

            {/* users list */}
          {
             Users.map((User) => (
            <Profile User={User}/>
           ))
          }


        </section>
      
  )
}

export default Home
