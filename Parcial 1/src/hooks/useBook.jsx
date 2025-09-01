import { useState, useEffect } from "react";

const useBook = () => {
    const [book, setBook] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
    const getBook = async () => {
      try {
        const datos = await fetch('https://openlibrary.org/search.json?q=YOUR_QUERY&limit=10').then((res) => res.json());
        setBook(datos);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    }
    getBook();
  },[])

  return { book, error, loading }
}

export default useBook;