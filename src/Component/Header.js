import React from 'react'

const Header = ({title}) => {
  const headerStyle = {
    backgroundColor: 'lightblue',
    padding: '20px',
    color: 'white',
    top:0,
    left:0
  };
  return (
    <>
    <header style={headerStyle} >
      <h1>{title}</h1>
    </header>

    
     
    </>
   
  )
    // Header.defaultProps={
    //   title: 'Default title'
    // }
  
}

export default Header
