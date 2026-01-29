'use client'
import axios from "axios";
import { useState,useEffect } from "react";
import Link from "next/link";
import {useParams, useRouter} from "next/navigation";


export default function BookEdit()
{
    const router = useRouter();
    const params = useParams();
    const bookId =params.id;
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
    useEffect(() =>
    {
        axios.get("http://localhost:8000/books/"+ bookId)
        .then((response) =>
        {
            setTitle(response.data.title)
            setAuthor(response.data.author)
            setLanguage(response.data.language)
            setPrice(response.data.price)
            setDescription(response.data.book_description)
            setPublishDate(response.data.book_publish_date)
            setTotalParts(response.data.total_parts)

        })
        .catch((error) => alert("not saved"))
    },[bookId])
    const handleSubmit = (e) =>
    {
        e.preventDefault();
        axios.put("http://localhost:8000/books/"+bookId,bookdata)
        .then((response) =>{
            alert("update") 
            router.push("/BookDetails/" + bookId)
        })
        .catch((error) => alert("Not Saved"));
    }
    return(
        <div className="container mt-3" style={{maxWidth:"500px"}}>
            <h4 className=" text-center">Add More Books</h4>
            <form className="p-2" method="post" onSubmit={handleSubmit}>
                <div>
                <label>Title </label>
                <input type="text" value={Title} onChange={(e)=>{setTitle(e.target.value)}} className="form-control"></input>
                <label>Author </label>
                <input type="text" value={Author} onChange={(e)=>{setAuthor(e.target.value)}} className="form-control"></input>
                <label>Language </label>
                <input type="text" value={Language} onChange={(e)=>{setLanguage(e.target.value)}} className="form-control"></input>
                <label>Price </label>
                <input type="number" value={Price} onChange={(e)=>{setPrice(e.target.value)}} className="form-control"></input>
                <label>Book Description </label>
                <input type="text" value={Description} onChange={(e)=>{setDescription(e.target.value)}} className="form-control"></input>
                <label>Publish date </label>
                <input type="date" value={PublishDate} onChange={(e)=>{setPublishDate(e.target.value)}} className="form-control"></input>
                <label>Total Parts </label>
                <input type="number" value={TotalParts} onChange={(e)=>{setTotalParts(e.target.value)}} className="form-control"></input>
                </div>
                &nbsp;
                <div>
                    <input type="submit" value="Update" className="btn btn-primary" /> &nbsp;
                    <Link href="/" className="btn btn-info">View Book List</Link>
                </div>
            </form>
            
        </div>
    )
}