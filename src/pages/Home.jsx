import '../App.css'
import { Link } from 'react-router-dom'

function Home() {


    return (
        <div className='w-full h-screen text-white bg-gray-900'>
            <div className='p-2 mx-auto w-[50%] h-full text-white bg-black'>
                <div className='mx-auto border border-gray-500 h-full flex  flex-col items-center justify-center gap-6'>
                    <h1 className='text-center text-5xl font-bold'>
                        Welcome to Chat-App
                    </h1>

                    <button className='border border-white p-4 rounded-3xl cursor-pointer hover:bg-white hover:text-black hover:border-gray-500 active:scale-80'>
                        <Link to='/Chat'>
                            Start a New Chat
                        </Link>
                    </button>

                </div>
            </div>
        </div>
    )
}

export default Home
