'use client'
import axios from "axios";
import { useState,useEffect } from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";


export default function BookCreate()
{
    const router = useRouter();
    const [Title, setTitle] = useState("");
    const [Author, setAuthor] = useState("");
    const [Language, setLanguage] = useState("");
    const [Price, setPrice]= useState(0);
    const [Description, setDescription] = useState("");
    const [PublishDate, setPublishDate] =useState("");
    const [TotalParts, setTotalParts] =useState(0);

    const bookdata ={
        title:Title,
        author:Author,
        language:Language,
        price:parseInt(Price),
        book_description:Description,
        book_publish_date:PublishDate,
        total_parts:parseInt(TotalParts)
    };
    const handleSubmit = (e) =>
    {
        e.preventDefault();
        axios.post("http://localhost:8000/books",bookdata)
        .then((response) => router.push("/BookList"))
        .catch((error) => alert("Not Saved"));
    }
    return(
        <div className="container mt-3" style={{maxWidth:"500px"}}>
            <h4 className=" text-center">Add More Books</h4>
            <form className="p-2" method="post" onSubmit={handleSubmit}>
                <div>
                <label>Title </label>
                <input type="text" placeholder="Title" onChange={(e)=>{setTitle(e.target.value)}} className="form-control"></input>
                <label>Author </label>
                <input type="text" placeholder="Author" onChange={(e)=>{setAuthor(e.target.value)}} className="form-control"></input>
                <label>Language </label>
                <input type="text" placeholder="Language" onChange={(e)=>{setLanguage(e.target.value)}} className="form-control"></input>
                <label>Price </label>
                <input type="number" placeholder="Price" onChange={(e)=>{setPrice(e.target.value)}} className="form-control"></input>
                <label>Book Description </label>
                <input type="text" placeholder="Book Description" onChange={(e)=>{setDescription(e.target.value)}} className="form-control"></input>
                <label>Publish date </label>
                <input type="date" onChange={(e)=>{setPublishDate(e.target.value)}} className="form-control"></input>
                <label>Total Parts </label>
                <input type="number" placeholder ="Total no. of parts" onChange={(e)=>{setTotalParts(e.target.value)}} className="form-control"></input>
                </div>
                &nbsp;
                <div>
                    <input type="submit" value="Add Books" className="btn btn-primary" /> &nbsp;
                    <Link href="/" className="btn btn-info">View Book List</Link>
                </div>
            </form>
            
        </div>
    )
}