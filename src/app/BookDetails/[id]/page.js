'use client'

import axios from "axios";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
export default function BookDetails()
{
    const router=useRouter();
    const param=useParams();
    const bookid=param.id;
    const[books,setBookDetails] = useState([]);
    const handleDelete = () =>
    {
        var conf=confirm("Do you really want to delete the data?");
        if(conf)
        {
            axios.delete("http://localhost:8000/books/"+bookid)
            .then((response) => router.push("/BookList/"))
            .catch((error) => console.log(error))
        }
    }
    useEffect(()=>{
    axios.get("http://localhost:8000/books/"+bookid)
    .then((response) => setBookDetails(response.data))
    .catch((error) => console.log(error))
    })
    const goToEdit = (id) =>
    {
        router.push("/BookEdit/"+id);
    }
    return(
        <div>
            <h3 className="text-center">Book Details</h3>
        <div className="card container mt-3" style={{maxWidth:"500px"}}>
        
        <div className="card-body">
            <header className="card-header">
                <h1>
                    {books.title}
                </h1>
            </header> 
            <section className="card-body">
            <p className="card-subtitle mb-2">Author Name: {books.author}</p>
            <p>Language: {books.language}</p>
            <p>Rs.: {books.price}</p>
            <p>Book Description: {books.book_description}</p>
            <p>Publish Date: {books.book_publish_date}</p>
            <p>Total Parts: {books.total_parts}</p>
            </section>
            <footer>
                <a onClick={()=>goToEdit(books.id)} className="btn btn-warning btn-sm">Edit</a> &nbsp;
                <button onClick={handleDelete} className="btn btn-danger btn-sm">Delete</button> &nbsp;
                <Link href="/" className="btn btn-info btn-sm">View Book List</Link>
                
            </footer>
        </div>

        </div></div>

    )
}