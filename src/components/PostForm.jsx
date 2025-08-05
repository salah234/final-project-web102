// Form for creating a new post (MAKE SURE FOR IMAGE UPLOAD URL TO USE SUPABASE STORAGE and then use url to store in image_url column)

import React, {useEffect, useState} from "react";
import { supabase } from "../supabaseClient";
import { useNavigate, useParams } from "react-router-dom";

//editpost is a toggle if we are in editing mode or not
const PostForm = () => {
    const { postID} = useParams();
    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [imageURL, setImageURL] = useState("");
    const [errorMsg, setErrorMsg] = useState("");
    const [loading, setLoading] = useState(false)

    const isEditing = !!postID

    useEffect(() => {
        const editData = async () => {
                if (isEditing) {
                    setLoading(true);
                    const {data, error} = await supabase.from("posts")
                    .select("*")
                    .eq("id", postID)
                    .single()
                    if (error) {
                        setErrorMsg("Failed to load post");
                        setLoading(false);
                        return;
                    }
                    setTitle(data.title || "");
                    setContent(data.content || "");
                    setImageURL(data.image_url || "");
                    setLoading(false)
                }
            }
            editData();
        }, [postID, isEditing])
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrorMsg("")

        try {
            if (isEditing) {
                const { error } = await supabase.from("posts").update({title, content, image_url: imageURL}).eq("id", postID)
                if (error) {
                    throw new Error("Error editing in supabase")
                }
                navigate(`/posts/${postID}`)
            } else {
                const { error } = await supabase
                    .from("posts")
                    .insert([{ title, content, image_url: imageURL }]);
                if (error) {
                    throw new Error("Error creating post") 
                }
                navigate(`/`)
            } 
        } catch (err) {
                setErrorMsg(err.message || "Something went wrong");
 
            } finally {
                setLoading(false)
            }
        }
    
    return (
        <div className="form-container">
            <h2>{isEditing ? "Edit Post" : "Create a new Thread/Post"}</h2>
            {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}
            {loading && <p>Loading now...</p>}
            <form onSubmit={handleSubmit}>
                <div className="post-form-input-container">
                    <input type="text" value={title} placeholder="Title" onChange={(e) => setTitle(e.target.value)} required>
                    </input>
                    <input type="text" value={content} placeholder="Content (Optional)" onChange={(e) => setContent(e.target.value)}>
                    </input>
                    <input type="text" value={imageURL} placeholder="Image URL (Optional)" onChange={(e) => setImageURL(e.target.value)}>
                    </input>
                    <div className="button-form">
                        <button type="submit" disabled={loading}>{isEditing ? "Update Post" : "Create Post"}</button>
                    </div>
                </div>

            </form>

        </div>
    )

}

export default PostForm;