//funzione di debounce generica (é una clouser function)
function debounce(callback, delay) {
  let timer;
  return (value) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      callback(value)
    }, delay)
  }
}

import { useCallback, useEffect, useState } from 'react'

import './App.css'

function App() {

  //var di stato per la parola cercata
  const [query, setQuery] = useState('')
  //var di stato array oggetti suggeriti
  const [searchedItems, setSearchedItems] = useState([])
  //var di stato prodotto cliccato
  const [selectedProd, setSelectedProd] = useState(null)

  //chiamata per ricerca prodotti
  const getData = (query) => {
    if (!query.trim()) {
      setSearchedItems([]);
      return;
    }
    fetch(`http://localhost:3333/products?search=${query}`)
      .then(res => res.json())
      .then(data => {
        setSearchedItems(data)
        console.log('api call:', query, data);
      })
      .catch(err => console.error(err));
  }

  //chiamata debouncata
  const deboouncedGetData = useCallback(debounce(getData, 700), [])

  //chiamata per recuperare prodotto
  const getProduct = (id) => {
    fetch(`http://localhost:3333/products/${id}`)
      .then(res => res.json())
      .then(prod => {
        setSelectedProd(prod)
        setQuery("")
        setSearchedItems([])
      })

      .catch(err => console.error(err)
      )
  }

  useEffect(() => {
    deboouncedGetData(query)
  }
    , [query])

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
            <li
              onClick={() => getProduct(s.id)}
              key={s.id}>{s.name}</li>))}
        </ul>

      )}
      {selectedProd && (
        <div className='card'>
          <h2>{selectedProd.name}</h2>
          <img src={selectedProd.image} alt={selectedProd.name} />
          <p>{selectedProd.price}</p>
          <p>{selectedProd.description}</p>
        </div>)}
    </>
  )
}

export default App