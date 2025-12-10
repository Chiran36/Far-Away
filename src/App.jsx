import { useState } from 'react';
import './App.css'
import Logo from './Logo';
import Form from './Form';
import PackingList  from './PackingList';


export default function App() {
  const [items, setItems] = useState([]);

  function handleClearList(){
    const confirmed = window.confirm("Are you sure you want to delete all the items?");
    
    if(confirmed) setItems([]);

  }
  function handleAddItems(item) {
    setItems((items) => [...items, item]);
  }
  function handleDeleteItem(id) {
    setItems((items) => items.filter((item) => item.id !== id));
  }
  function handleToggleItem(id) {
    setItems(items => items.map((item) => item.id == id ? { ...item, packed: !item.packed } : item))
  }
  return (
    <>
      <div className="app">
        <Logo />
        <Form handleAddItems={handleAddItems} />
        <PackingList items={items} onDeleteItem={handleDeleteItem}  onToggleItem={handleToggleItem} onClearList={handleClearList} />
        <Stats items={items} />
      </div>
    </>
  )
}



function Stats({ items }) {
  if (!items.length) {
    return <p className="footer">
      <em>
        Start adding some items to your packing list 🚀
      </em>
    </p>
  }

  const numItems = items.length;
  const numPacked = items.filter((item) => item.packed).length;
  const percentage = Math.round((numPacked / numItems) * 100) || 0;
  return (
    <>
      <footer className='stats'>
        <em>
          {percentage === 100 ? "you got everything! Ready to go ✈️" : `🧳 You have ${numItems} items in your list, and you already packed ${numPacked}(${percentage}%)`}



        </em>
      </footer>
    </>
  )
}