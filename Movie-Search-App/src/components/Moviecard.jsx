import React from 'react'

const Moviecard = ({ movie }) => {
  console.log(movie.poster_path);



  const imgUrl = movie.poster_path
    ? "https://image.tmdb.org/t/p/w500" + movie.poster_path
    : "https://via.placeholder.com/200x300?text=No+Poster";

  return (
    <div className='flex justify-items-center-safe m-5 pr-10 space-x-6 border-2  hover:border-blue-400 hover:bg-gray-200 rounded-3xl '>
      
      <img 
        src={imgUrl}
        alt={movie.title}
        className={'max-w-40 max-h-50 m-4 ml-3 rounded-3xl border-3 border-blue-400 '}
      />
      <div className=' flex-col mt-2 mr-44 p-5 text-xl font-semibold'>
      <h3 className='text-3xl font-sans'>{movie.title}</h3>
      <p>Year: {movie.release_date}</p>
      <p>Popularity: {movie.popularity}</p>
      <>Overview:</>
      <p>{movie.overview}</p>
     </div> 
    </div>
  )
}

export default Moviecard;
