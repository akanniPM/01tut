import React from 'react'
import ShoppingList from '../ShoppingList'


const Content2 = ({items, handleDelete, handleCheck}) => {
   

        
  return (
    <main>
        {items.length?(
           <ShoppingList 
                items={items}
                handleCheck={handleCheck}
                handleDelete={handleDelete}
           />
        ):
        (<p style={{textAlign: 'center'}}>Your list is empty</p>
        )}
    </main>
  )
}

export default Content2
