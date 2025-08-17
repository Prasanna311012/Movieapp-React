import React, { useEffect, useState } from "react";
import Moviecard from "../components/Moviecard";

const Home = () => {
    const [movies,setMovies]=useState([])
    const [page,setPage]=useState(1)
    const [search,setSearch]=useState("")
    useEffect(()=>{
        let url=`https://api.themoviedb.org/3/movie/popular?page=${page}&api_key=6564b334b1acc5df1ce92cad37139d61`
        if(search){
            url=`https://api.themoviedb.org/3/search/movie?query=${search}&api_key=6564b334b1acc5df1ce92cad37139d61`
        }

        fetch(url)
        .then((response)=>response.json())
        .then((data)=>setMovies(data.results))
    },[page,search])
    return (
        <div className="p-4 pt-16">
            <input className="border border-gray-700 p-2 w-3/4 md:w-1/2 rounded bg-gray-900 bg-opacity-60 backdrop-blur-md
            text-white fixed top-16 left-1/2 transform -translate-x-1/2 z-10"
                type="text" placeholder="Search Movies..."
                onChange={(e)=>setSearch(e.target.value)}
                ></input>
            <div className="movies-container grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-16">
                {movies.map((movie)=>{
                    return(
                    <Moviecard key={movie.id} movie={movie}/>
                    )
                })}
                
            </div>
            <div className="pagination-container flex justify-between mt-5">
                <button className="bg-gray-700 px-2 py-1 rounded text-white"
                disabled={page==1}
                onClick={()=>{setPage((prev)=>prev-1)}}>Previous</button>
                <button className="bg-gray-700 px-2 py-1 rounded text-white" onClick={()=>{setPage((prev)=>prev+1)}}>Next</button>
            </div>
        </div>
    )
}

export default Home;