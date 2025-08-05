import React, {useState, useEffect} from "react";
import Header from "./Header";
import { supabase } from "../supabaseClient";
import { Link } from "react-router-dom";







const Home = () => {
    const [posts, setPosts] = useState([]);
    const [sortBy, setSortBy] = useState("created_at");
    const [ascending, setAscending] = useState(true)

    useEffect(() => {
        const fetchPosts = async () => {
            const {data, error} = await supabase.from("posts").select("id, created_at, title, upvotes").order(sortBy, {ascending: ascending});
            if (error) {
                console.error("Error", error.message);
            } else {
                setPosts(data)
            }
        }
        fetchPosts();

    }, [sortBy, ascending]) // Render when someone changes how sorting is conducted for the posts.




    return (
    <div>
        <Header></Header>
        <div className="sort-buttons">
            <button onClick={() => {
                if (sortBy === "created_at") {
                    setAscending(!ascending);
                } else {
                    setSortBy("created_at")
                    setAscending(false);
                }
            }}>  
           {sortBy === "created_at"
                ? ascending
                    ? "Latest First"
                    : "Oldest First" : "Sort by Time"}
            </button>
            <button onClick={() => {
                if (sortBy === "upvotes") {
                    setAscending(!ascending);
                } else {
                    setSortBy("upvotes");
                    setAscending(false)
                }
             }}> {sortBy === "upvotes"
                    ? ascending
                        ? "Least Upvoted"
                        : "Most Upvoted"
                    : "Sort by Upvotes"}</button>
        </div>
        <h2>Posts</h2>
        {posts.length === 0 ? (
            <p>No Posts!</p>
        ) : (
            <div className="home-post">
                {posts.map((post) => (
                    <div key={post.id} className="home-post-card">
                        <p><small>Posted on {new Date(post.created_at).toLocaleString()}</small></p>
                        <Link to={`/posts/${post.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                            <h3 className="hover-title">{post.title}</h3>
                        </Link>
                        <p>{post.upvotes || 0} upvotes </p>

                    </div>
                ))}

            </div>

        )}
    </div>
    )
    

}

export default Home;