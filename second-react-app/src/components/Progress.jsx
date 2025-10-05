import React from 'react';

const Progress = (props) => {
    return ( 
        <div className='pro flex justify-between border-1 border-black rounded-md mt-2 w-96 p-2'>
            <div>{(props.count*25+25)}<span>%</span></div>
            <div>{props.count+1} of 4</div>
        </div>
     );
}
 
export default Progress;