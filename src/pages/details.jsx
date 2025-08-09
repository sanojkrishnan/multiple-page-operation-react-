import { useEffect, useState } from "react";
import { Link, useParams,} from "react-router-dom";

export default function Details() {
    const { id } = useParams();  //new hook to access dynamic params in API
    const [post, setPost] = useState();
    
    const fetchPosts = async() => {

    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const data = await res.json();
    console.log(data);
    setPost(data);
    }
    useEffect(()=>{fetchPosts()});

    if(!post){
        return (<div>Loading...</div>)
    }
    return (
        <div>
            <h1>{post.title}</h1>
            <hr/>
            <p>{post.body}</p>
            <br/>
            <Link to="/posts">Go Back</Link>
        </div>
    )
}