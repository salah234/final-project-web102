// POST PAGE 
// Click on a post, gives all infor and a button for upvotes.

import React, {useEffect, useState} from "react"
import { useParams, useNavigate } from "react-router-dom"
import { supabase } from "../supabaseClient";

const Post = () => {
    const { postID } = useParams()
    const [post, setPost] = useState(null)
    const [comments, setComments] = useState([])
    const [comment, setComment] = useState("")

    const navigate = useNavigate()

    useEffect(() => {
        const fetchPost = async () => {
            const { data, error } = await supabase
                    .from("posts")
                    .select("*")
                    .eq("id", postID)
                    .single();

                if (error) {
                    console.error("Failed to fetch post:", error.message);
                } else {
                    setPost(data);
                }

                if (error) {
                    console.error("Failed to fetch comments:", error.message);
                } else {
                    setPost(data)
                    setComments(data.comments || []);
                }
        };

        fetchPost();
    }, [postID])


    const handleIncVote = async () => {
        const { data, error } = await supabase
        .from("posts")
        .update({ upvotes: post.upvotes + 1 })
        .eq("id", postID)
        .select()
        .single();

    if (error) {
        console.error("Upvote failed:", error.message);
        return;
    }
    setPost(data)
    };

    const handleEdit = () => {
        navigate(`/edit/${postID}`);
        
        
    };

    const handleDelete = async () =>  {
        const confirm = window.confirm("Are you sure you want to delete this post?");
        if (!confirm) return;

        try {
            const {error} = await supabase.from("posts").delete().eq("id", postID)
            if (error) {
                throw error;
            }
            navigate("/"); // go back to home after delete
        } catch (error) {
            console.error("Delete failed:", error.message);
        }
        
    }
    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (!comment.trim()) {
            return;
        }
        try {
            const newComment = {text: comment, created_at: new Date().toISOString()};
            const updatedComments = [...(post.comments || []), newComment];
            const { data, error } = await supabase
            .from("posts")
            .update({ comments: updatedComments })
            .eq("id", postID)
            .select()
            .single();

            if (error) {
                throw error;
            }
            setPost(data)
            setComments(updatedComments)
            setComment('')
        } catch (error) {
            console.error("Delete failed:", error.message);
        }
    };
    if (!post) {
        return <p>No Posts</p>
    }

    return (
        <div className="post-page">
            <p><small>Posted on {new Date(post.created_at).toLocaleString()}</small></p>
            <h2>{post.title}</h2>
            <p>{post.content}</p>
            <img src={post.image_url} alt="post" style={{maxWidth: '100%'}}/>

            <div className="post-buttons">
                <div className="left-post-btn">
                    <button onClick={handleIncVote}>{post.upvotes} Upvotes! 👍🏾</button>
                </div>

                <div className="right-post-btn">
                    <button onClick={handleEdit}>Edit Post</button>
                    <button onClick={handleDelete}>Delete Post</button>
                </div>
            </div>
            <div>
                <h3>Comment Section</h3>
                <div className="comment-form-container">
                        <form onSubmit={handleCommentSubmit} className="form-2">
                            <input type="text" value={comment}  placeholder="Type your Comment" onChange={(e) => setComment(e.target.value)}/>
                            <button className="post-sub" type="submit">Submit</button>
                        </form>
                    <div className="comments">
                        <ul>
                            {comments.map((c, idx) => (
                                <li key={idx}>{c.text}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>


        </div>

    )
};

export default Post;