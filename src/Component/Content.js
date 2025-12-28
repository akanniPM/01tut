import React from 'react'
import { useState } from 'react'

const Content = () => {
    const [name, setName]= useState('bolaji')
    const [count, setCount]= useState(0)
    const handleNameChange=()=>{
    const name = ['kenny', 'mariam', 'aisha', 'habib']
    const int = Math.floor(Math.random()* 4)
    setName(name[int])
  }
  const handleClick= ()=>{
    setCount(count+1)
    console.log(count);
    
  }
  const handleClick2= (name)=>{
    console.log(`${name} clicked it`, count);}
  const handleClick3= (e)=>{
    console.log(e.target);
    
  }
  return (
    <main>
      <p onDoubleClick={handleClick}>
        hello {name}
      </p>
      <button onClick={handleClick}>click me!!</button>
      <button onClick={handleNameChange}>change name!!</button>
      <button onClick={()=>handleClick2('Dave')}>click me!!</button>
      <button onClick={(e)=>handleClick3(e)}>click me3!!</button>
    </main>
  )
}

export default Content
