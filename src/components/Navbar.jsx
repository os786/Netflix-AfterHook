import { memo } from "react";

function Navbar({user, page, setPage, search, setSearch, logout}){
    return(
        <nav className="navbar">
            <h2 className="logo">Netflix</h2>
            <div className="nav-links">
                <button onClick={()=>setPage("home")}>Home</button>
                <button onClick={()=>setPage("movies")}>Movies</button>
                <button onClick={()=>setPage("series")}>Web Series</button>
                <button onClick={()=>setPage("mylist")}>My List</button>
            </div>

            <div className="nav-right">
                <input type="text" placeholder="Search....." value={search} onChange={(e)=>setSearch(e.target.value)}/>
                <span>{user.name}</span>
                <button className="logout-btn" onClick={logout}>Logout</button>
            </div>
        </nav>
    );
}
export default memo(Navbar);