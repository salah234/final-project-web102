import React, { useState } from "react";
import { Link, useNavigate} from "react-router-dom";




const Header = () =>  {
    const [query, setQuery] = useState("");
    const navigate = useNavigate()
    
    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/search?q=${encodeURIComponent(query)}`)

        }
    }

    return (
        <div className="header-container">
            <div className="left-header-container">
            <Link to="/"> <h3>SportsFinder</h3></Link>
            <form className="input-container" onSubmit={handleSearch}>
                    <input 
                        type="text" 
                        placeholder="Topic Search..." 
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <button type="submit">Search</button>
                </form>
            </div>
            <div className="right-header-container">
                <Link to="/post-form">Create New Post</Link>
            </div>
        </div>

    )


}


export default Header;