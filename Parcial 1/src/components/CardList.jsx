import CardBook from "./CardBook.jsx";

const BookList = ({book}) => {
    
    return(
        <>
            {book.map((book) => 
            <CardBook book={book} key={book.id}/>)}
        </>
    )
}

export default BookList;