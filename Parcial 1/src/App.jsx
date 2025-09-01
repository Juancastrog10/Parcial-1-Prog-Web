import { useState } from 'react'
import './App.css'
import CardBook from './components/CardBook'
import useBook from './hooks/useBook'
import getBook from './hooks/useBook';

function App() {
  const [search, setSearch] = useState('');  
  const {book,error,loading} = useBook();
  
  const getBook= book.search((book) => book.title);  

  return (
    <>
      <input 
      type='text'
      placeholder='Search Book'
      value={search}
      onChange={(e)=>setSearch(e.target.value)}
      />
      <CardBook book={getBook}></CardBook>
    </>
  )
}

export default App
