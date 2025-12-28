import React from 'react'
import { FaTrashAlt } from 'react-icons/fa'

const ShoppingList = ({items, handleDelete, handleCheck}) => {
  return (
     <ul>
            {items.map((item)=>(
                <li className='item' key={item.id}>
                    <h3>{item.item}</h3>
                    <input 
                    type="checkbox"
                    onChange={()=>handleCheck(item.id)} 
                    checked={item.checked}
                    />
                    <label 
                    style={(item.checked)? {textDecoration: 'line-through'} : null}
                    onDoubleClick={()=>handleCheck(item.id)}
                    >{item.item}</label>
                        <FaTrashAlt 
                        onClick={()=>handleDelete(item.id)}
                        role='button' 
                        tabIndex='0'
                    />
                </li>
            ))}
        </ul>
    )
}

export default ShoppingList
