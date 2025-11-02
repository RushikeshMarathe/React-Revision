
const Profile = ({User}) => {


  return (
    <div className='flex justify-around items-center py-4 w-[400px] shadow-md rounded-lg mx-auto bg-white'>
        {/* Profile Image */}
        <div className='rounded-full'>
            <img src={User.image} alt="User" 
            className="w-[50px] rounded-full"/>
        </div>

        {/* User Details */}
        <div>
            <h3 className='font-bold'>{User.name}</h3>
            <p className='text-slate-600'>{User.role}</p>
        </div>

        {/* Follow Button */}
        <button type='button' className='bg-blue-500 px-3 py-1 rounded-md text-white'>Follow</button>
      
    </div>
  )
}

export default Profile
