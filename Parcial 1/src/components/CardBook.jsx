const CardBook = ({book}) => {

const handleClick = () => {

}


    return (
    <>
        <p>{book.title}</p>
        <p>{book.author_name}</p>
        <p>{book.first_publish_year}</p>
        <button onClick={handleClick}>Add to list</button> 
    </>
    )
}

export default CardBook;