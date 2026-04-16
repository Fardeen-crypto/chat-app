import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import User1 from '../assets/user-pic.png'
import User2 from '../assets/user-pic-2.webp'


const Chat = () => {

    const [user, setUser] = useState("user1")
    const [message, setMessage] = useState([]);
    const [input, setInput] = useState('');



    function sendMessage() {
        if (input.trim() === '') {
            return;
        }


        // const copyMessages = [...message];
        // copyMessages.push({ sender: user, msg: input, id: Date.now() + Math.random() });
        setMessage((prevItems) => ([
            ...prevItems,
            { sender: user, msg: input, id: Date.now() + Math.random() }
        ]));
        setInput('');
        console.log(message)
    }


    const delMessage = (idToDelete) => {
        setMessage(prev => prev.filter(msg => msg.id !== idToDelete));
    }



    function changeUser() {
        console.log(user)
        if (user === "user1") {
            setUser("user2")
        }
        else {
            setUser("user1")
        }
    }



    return (
        <div className='w-full h-screen text-white bg-gray-900'>

            <div className='p-2 mx-auto w-[50%] h-full text-white bg-black'>

                <div className=' h-full border border-gray-600 relative'>

                    <div className='m-0  border-b border-gray-600 w-full flex items-center text-center justify-between p-2'>
                        <button className='ml-3 border border-white p-1 px-4  rounded-lg cursor-pointer hover:bg-white hover:text-black hover:border-gray-500 active:scale-95'>
                            <Link to='/'>
                                &larr;
                            </Link>
                        </button>

                        {user === "user1" ? (<div className='flex gap-2 items-center '>
                            <img src={User1} alt="" className='h-10' />
                            <h1 className='bg-white text-black rounded-lg p-1 px-3'>User 1</h1>
                        </div>)
                            : (
                                <div className='flex gap-2 items-center '>
                                    <img src={User2} alt="" className='h-10' />
                                    <h1 className='bg-white text-black rounded-lg p-1 px-3'>User 2</h1>
                                </div>
                            )
                        }


                        <button onClick={changeUser} className='border border-white rounded-xl p-2 text-sm cursor-pointer active:scale-90 hover:bg-white hover:text-black'>
                            Change User
                        </button>
                    </div>

                    <div className='w-full h-[80%] p-4 m-0.5 text-white flex items-end'>
                        <div className='flex flex-col gap-4 w-full h-full justify-end overflow-y-auto'>
                            {message.map(chat => {
                                const isMe = chat.sender === user;
                                return (
                                    <div key={chat.id}>
                                        <div className={
                                            isMe
                                                ? 'flex gap-0.5 flex-row-reverse items-center'
                                                : 'flex gap-0.5 flex-row justify-start items-center'
                                        }>
                                            {/* Avatar */}
                                            <img
                                                src={chat.sender === "user1" ? User1 : User2}
                                                alt=""
                                                className='h-6'
                                            />

                                            {/* Message Box */}
                                            <p className={`py-1 px-2 rounded-2xl text-base w-fit wrap-break-words
                                            ${isMe ? 'bg-blue-700 text-white' : 'bg-gray-300 text-black'}`}>
                                                {chat.msg}
                                            </p>

                                            {/* Delete Button */}
                                            {isMe && (
                                                <button className='cursor-pointer' onClick={() => delMessage(chat.id)}>
                                                    <i className="text-red-500 bi bi-trash"></i>
                                                </button>
                                            )}
                                        </div>
                                        <br />
                                    </div>
                                );
                            })}
                        </div>

                    </div>



                    <div className='absolute bottom-0 w-[98%] mx-1.5 mb-1.5 p-2  flex justify-between items-center border border-gray-600  rounded-lg'>
                        <input type="text" placeholder='Enter your message' className='w-full outline-0'
                            value={input} onChange={(e) => { setInput(e.target.value) }}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    sendMessage();
                                }
                            }}
                        />
                        <button className='bg-white py-0.5 px-3 rounded-xl cursor-pointer active:scale-95 hover:bg-gray-200'
                            onClick={sendMessage}
                        >
                            <i className="text-black fa-solid fa-arrow-right"></i>
                        </button>
                    </div>

                </div>

            </div>

        </div >
    )
}

export default Chat
