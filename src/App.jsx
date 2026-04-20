import { useEffect, useState } from 'react'

import './App.css'

function App() {

  //var di stato per la parola cercata
  const [query, setQuery] = useState('')
  //var di stato array oggetti suggeriti
  const [searchedItems, setSearchedItems] = useState([])
  



  //chiamata per ricerca prodotti

  useEffect(() => {
    if (!query.trim()) {
      setSearchedItems([]);
      return;
    }
    fetch(`http://localhost:3333/products?search=${query}`)
      .then(res => res.json())
      .then(data => setSearchedItems(data))
      .catch(err => console.error(err));
  }, [query])


  return (
    <>
      <h1>Ricerca intelligente</h1>
      <input
        type="text"
        placeholder='cerca un prdotto'
        value={query}
        onChange={e => setQuery(e.target.value)} />
      {searchedItems.length > 0 && (
        <ul className='dropdown'>
          {searchedItems.map((s) => (
            <li key={s.id}>{s.name}</li>))}
        </ul>
      )}
    </>
  )
}

export default App