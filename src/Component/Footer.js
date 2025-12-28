import React from 'react'

const Footer = ({length}) => {
    const today = new Date()
    const FooterStyle ={
        backgroundColor:'grey',
        position : 'fixed',
        bottom: 0,
        width: '100%'

    }
  return (
    <footer style={FooterStyle}>
      <h4> {length} list {length<=1? 'item': 'items'}</h4>
      <p>Copyright &copy; {today.getFullYear()}</p>
      <h3>hi {today.getUTCFullYear}</h3>
    </footer>
  )
}

export default Footer
