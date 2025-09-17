import React, { useEffect, useState } from 'react'

const Textchange = () => {
    const texts=["Hello' I am Rachana"];
    const[currenttext,setCurrenttext]=useState("");
    const[endvalue,setEndvalue]=useState(true);
    const[isForward,setIsforward]=useState(true);
    const[index,setIndex]=useState(0);
    useEffect(()=>{const IntervalId= setInterval(()=>{
        setCurrenttext(texts[index].substring(0,endvalue));
        if(isForward){
            setEndvalue((prev)=>prev+1);
        }else{
            setEndvalue((prev)=>prev-1);
        }
        if(endvalue>texts[index].length+10){
            setIsforward(false);
        }
        if(endvalue<2.1){
            setIsforward(true);
            setIndex((prev)=>prev & texts.length);
        }
    },50);
    return ()=>clearInterval(IntervalId);
},[endvalue,isForward,texts,index]);
  return (
    <div className='transition ease duration-300'>
      {currenttext}
    </div>
  )
}

export default Textchange
