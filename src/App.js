//import './App.css';
import Header from "./Component/Header";
import Content from './Component/Content';
import Footer from './Component/Footer';
import Content2 from "./Component/Content2";
import { useState } from "react";

function App() {
    const [items, setItems]= useState([
          {
              id:1, checked:false, item: 'half bag of garri'
              
          },
          {
              id:2, checked:true, item: '1 bag of rice'

          },
          {
              id:3, checked:true, item: 'beans'

          },
          {
              id:4, checked:false, item: '5L red oil'

          },
          {
              id:5, checked:false, item: 'Samsung S20'

          },
          {
              id:6, checked:true, item: 'a bottle of vitamins'

          },
          {
              id:7, checked:false, item: 'a crate of egg'

          },
          {
              id:8, checked:false, item: 'indomine'

          },
          {
              id:9, checked:true, item: 'bunch of plantain'

          },
          {
              id:10, checked:false, item: 'powerbank'

          }
      ])
      const handleCheck=(id)=>{
          const listItems= items.map((item)=> item.id===id? {...item, checked: !item.checked} : item)
          setItems(listItems)
          localStorage.setItem('shoppinglist', JSON.stringify(listItems))
          
      }
      const handleDelete= (id)=>{
          const listItems = items.filter((item)=>item.id !== id)
          console.log('id to delete', id);
          setItems(listItems)
          localStorage.setItem('shoppinglist', JSON.stringify(listItems))
      }

  
  return (
    <div className="App">
    < Header title={'groceries list'}/>
    {/* <p>hello {handleNameChange()}!</p> */}
    <Content/>
    <Content2 
      items={items}
      handleCheck={handleCheck}
      handleDelete={handleDelete}
    />
    <Footer length={items.length}/>
    </div>
  );
}

export default App;
