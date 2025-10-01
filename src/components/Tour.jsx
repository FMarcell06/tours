import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { getData } from '../utils'
import { MyCard } from './MyCard'

export const Tour = () => {
    const [data,setData]=useState([])
    useEffect(()=>{
        getData(setData)
    },[])
    data && console.log(data);

    
    
  return (
    <div className='flex flex-1 flex-wrap gap-4 p-5 justify-center items-center h-[auto] w-[100vw] bg-amber-500'>
        {data && data.map(obj=><MyCard key={obj.id} {...obj}/>)}
    </div>
  )
}