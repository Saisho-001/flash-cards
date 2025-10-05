import React, { useState } from 'react';

const Card = (props) => {

    const [showQuestion, setShowQuestion] = useState(true);

    return ( 
        <div className='card flex flex-col border-1 border-black rounded-md mt-2 w-96 p-2'>
            <div className='qst h-56 bg-gray-200 rounded-md flex justify-center items-center'>
                <p className='p-2'>{showQuestion ? props.question : props.answer}</p>
            </div>
            <div className='btns min-h-8 flex justify-between mt-2 bg-gray-200 rounded-md'>
                <button className='prev cursor-pointer p-2 rounded-md hover:bg-gray-300 active:bg-gray-500' disabled={props.count <= 0} onClick={() =>{
                    if (props.count > 0){
                        props.setCount(props.count-1);
                        setShowQuestion(true);
                    }
                }}>&lt; Previous</button>
                <button className='mid cursor-pointer p-2 rounded-md hover:bg-gray-300 active:bg-gray-500' onClick={() =>{
                    setShowQuestion(!showQuestion);
                }}>{showQuestion ? 'Show answer': 'Show question'}</button>
                <button className='next cursor-pointer p-2 rounded-md hover:bg-gray-300 active:bg-gray-500' disabled={props.count >= 3} onClick={() =>{
                    if (props.count < 3){
                        props.setCount(props.count+1);
                        setShowQuestion(true);
                    }
                }}>Next &gt;</button>
            </div>
        </div>
     );
}
 
export default Card;