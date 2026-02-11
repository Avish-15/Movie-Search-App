import React, { useState } from 'react'

const Searchbar = ({onSearch}) => {
    const [query,setQuery]=useState("");
    
    const handleSubmit=(e)=>{
        e.preventDefault();
        onSearch(query);
    }


  return (
    <div className='flex justify-center '>
        <form onSubmit={handleSubmit} className='flex gap-3 mt-12 mb-12'>
        
        <input type="text"
        value={query}
        className={'py-2 px-6 border-2 border-gray-400 rounded focus:outline-blue-500 placeholder:italic placeholder:text-gray-500 placeholder:font-medium hover:bg-gray-400  hover:border-blue-700 '}
        
        placeholder='search Movie and tv show...'
        onChange={(e)=>setQuery(e.target.value)}
        />

        
        <button className='bg-blue-300 text-white px-4 rounded-lg hover:bg-blue-500'>Search</button>
        
      </form>
    </div>
  );
}

export default Searchbar;
