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
    <div className='flex flex-wrap gap-4 p-5 justify-between items-center'>
        {data && data.map(obj=><MyCard key={obj.id} {...obj}/>)}
    </div>
  )
}