import { useEffect, useState } from "react"

export const Form =()=>{
    const [query, setQuery] = useState('')
    const [results, setResults] = useState([])

    const handleChange =(e)=>{
       setQuery(e.target.value)
    }
    const handleSubmit =(e)=>{
        e.preventDefault();


    }
    //fetch data for url
   // const url = `https://fruit-search.freecodecamp.rocks/api/fruits?q=${query}`
    useEffect(()=>{
        if(query.trim()===""){
            setResults([])
            return;
        }
    const timeoutId = setTimeout(async() => {
        try {
            
            const response = await fetch(`https://fruit-search.freecodecamp.rocks/api/fruits?q=${query}`)  
            const data = await response.json()
            console.log('data',data)
            setResults(data.map(fruit => fruit.name))
        } catch (error) {
           console.log(error) 
        }
    }, 700);

    return ()=> clearTimeout(timeoutId)
    },[query])

    
    return (
        <>
      
    <div id='search-container'>
    
        <form onSubmit={e =>handleSubmit(e)}>
        <label htmlFor="search-input">Search for Fruits</label>
        <input 
        id="search-input"
         type="search" 
        value={query} 
        onChange={e=> handleChange(e)}
         placeholder="Search for fruit..."/
         >
        </form>
        </div>
         <div id="results">
        {results.length
        ? results.map((item, index)=>(<p key={index} className='result-item'>{item}</p>))
        : <p id='no-result'>No fruit found</p>}
         </div>
          </>)

}