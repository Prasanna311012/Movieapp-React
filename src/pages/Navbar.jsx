import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { WatchListContext } from "../context/WatchListContext";

const Navbar=()=>{
    const {watchlist}=useContext(WatchListContext)
    return(
       <nav className="flex justify-between bg-gray-900 text-white p-4 fixed top-0 w-full z-10">
        <Link to="/" className="text-xl font-bold">Cine World</Link>
        <Link to="/watchlist" className="text-xl">Watchlist({watchlist.length})</Link>
       </nav>
    )
}

export default Navbar;