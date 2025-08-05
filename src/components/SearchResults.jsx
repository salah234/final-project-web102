import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "../supabaseClient";


const useQuery = () => {
    return new URLSearchParams(useLocation().search)
}

const SearchResults = () => {
    const currQuery = useQuery().get("q") || ""
    const [resultSearch, setResultSearch] = useState([]);

    useEffect(() => {
        const fetchSearchResults = async () => {
            const {data, error} = await supabase.from("posts").select("*").ilike("title", `%${currQuery}%`)
            if (!error) {
                setResultSearch(data);
            }
        }
        if (currQuery) {
            fetchSearchResults();
        }

    }, [currQuery])


    return (
        <div>
            <h2>Search Results for "{currQuery}"</h2>
            {resultSearch.length === 0 ? (<p>No results Found</p>) :
            (
                <div className="post-title-results">
                    {resultSearch.map((post) => (
                        <div key={post.id} className="title-post-card">
                            {post.created_at && <p><small>Posted on {new Date(post.created_at).toLocaleString()}</small></p>}
                            <h3>{post.title}</h3>
                            <p>{post.content}</p>
                            <p>{post.upvotes}</p>
                            <p>{post.image_url}</p>
                           
                            <hr/>
                        </div>

                    ))}
                </div>
            )}
        </div>
    );

};

export default SearchResults;