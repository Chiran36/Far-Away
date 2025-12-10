import { useState } from "react";

function Form({ handleAddItems }) {

  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);



  
  function handleSubmit(e) {
    e.preventDefault();
    if (!description) return;

    const newItem = { description, quantity, packed: false, id: Date.now() }
    handleAddItems(newItem);
    setDescription("");
    setQuantity(1);
  }

  return (
    <>
      <form className="add-form" onSubmit={handleSubmit}>
        <h3>What do you need for your 😍 trip?</h3>
        <select name="" id=""
          value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
          {Array.from({ length: 20 }, (_, index) => index + 1)   /* little important*/
            .map((value) => <option value={value} key={value}>{value}</option>)}
        </select>
        <input type="text" placeholder='Item...' value={description} onChange={(e) => setDescription(e.target.value)} />
        <button type='submit' >Add</button>
      </form>
    </>
  )
}

export default Form;