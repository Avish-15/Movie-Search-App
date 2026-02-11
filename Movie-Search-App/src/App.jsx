import { useState } from 'react'

import './App.css'
import Searchbar from './components/Searchbar'
import Moviecard from './components/Moviecard'
import Header from './components/Header'

function App() {
  const [movies,setMovies]=useState([]);

  const [searched,setSearched]=useState(false);

  const SerachMovie=async(query)=>{
    const res=await fetch(`https://api.themoviedb.org/3/search/movie?api_key=626cd57f857ef4c3f8c08551e0b1b8b6&query=${query}`)
    
    const data= await res.json();
    console.log(data);
      setSearched(true);
      setMovies(data.results||[]);
    
  }

  return (

      <div className="min-h-screen">
        <Header/>
      <Searchbar onSearch={SerachMovie}/>

      
      {searched && movies.length===0?(
      <p className='text-gray-400 text-5xl font-bold text-center '>No Result found</p>
      ):
      
      (movies.map((movie)=>
      <Moviecard key={movie.id} movie={movie}/>))
}
</div>
    
  )
}

export default App
