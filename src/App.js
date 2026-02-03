
import { useState } from 'react';

function App() {
  const[words]=useState(
[

    { word: "React", meaning: "A JavaScript library for building user interfaces." },

    { word: "Component", meaning: "A reusable building block in React." },

    { word: "State", meaning: "An object that stores data for a component." }

]
)

const [search,setsearch]=useState("")
const [result,setresult]=useState(null)

const handlesearch=()=>{
  const filtered = words.find((w)=>w.word.toLowerCase()===search.toLowerCase());
  if(filtered){
    setresult(filtered.meaning)
  }
  else{
    setresult("Word not found in the dictionary.")
  }
}
  return (
    <div>
     <h1>Dictionary App</h1>
     <input type='text' value={search} onChange={(e)=>setsearch(e.target.value)}placeholder='Search for a word...'></input>
     <button onClick={handlesearch}>Search</button>
     <h3>Definitions:</h3>
     {result && <p>{result}</p>}
    </div>
  );
}

export default App;
