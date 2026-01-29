'use client'
import axios from "axios";
import { useState,useEffect } from "react";
import {useRouter} from "next/navigation";



export default function BookList()
{
    const router =useRouter();
    const [books,setBooks] = useState();
    useEffect(() =>
    {
        axios.get("http://localhost:8000/books")
        .then((response) => setBooks(response.data))
        .catch((error) => console.log(error))
    })
    const gotoview=(id)=>{
    router.push("/BookDetails/"+id);
  }
    return(
        <div className="container">
            <h4 className="text-center p-3">Book List</h4>
            <a href="/BookCreate" className="btn btn-info mt-2">Add more Books</a>
             &nbsp;&nbsp;
            <table className="table table-striped table-dark">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        books && books.map((bd) =>(
                            <tr key={bd.id}>
                                <td>{bd.id}</td>
                                <td>{bd.title}</td>
                                <td>{bd.author}</td>
                                <td>Rs. {bd.price}</td>
                                <td>
                                    <button type="button" onClick={()=>gotoview(bd.id)} className="btn btn-success">Show More</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
} 