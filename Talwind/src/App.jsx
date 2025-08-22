


import  { useRef, useState } from "react";
import { Sidebar1 } from "./sidebaar";


function App() {
 
  return (
    
     <div className="h-screen bg-white dark:bg-black  text-black dark:text-white">
        <h1> HI THERE</h1>
        <br></br>
      <button
        onClick={() => {
        const html = document.querySelector('html');
        const isDark = html.classList.contains('dark');
        html.classList.toggle('dark', !isDark);
    
      }}
>
  TOGGLE
</button>

      
     </div>
    
    
  )

}

export default App
