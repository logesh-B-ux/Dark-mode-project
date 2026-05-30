import React, { useState } from 'react'

function DarkMode() {

    const[darkmode,setDarkmode]=useState(false);

    const changetheme=()=>{
        setDarkmode(!darkmode);
    }

  return (

        <div className={darkmode?'dark':'light'}>
            <h1>{darkmode?'Dark Mode':'Light Mode'}</h1>
            <button onClick={changetheme}>Switch to {darkmode?'Light Mode':'Dark Mode'}</button>

        </div>
  )
}

export default DarkMode