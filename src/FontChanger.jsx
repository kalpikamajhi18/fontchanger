import React from 'react'
import { useState } from 'react'

const FontChanger = () => {
    const [username, setUsername]= useState("")
    const [fonts, setFonts] = useState([
      { fontName : "Inter"},
        { fontName : "Roboto"},
          { fontName : "Fleur De Leah"},
            { fontName : "Alumini Sans Pinstripe"},
              { fontName : "Iceland"},
                { fontName : "Caveat"},
                  { fontName : "Homemade Apple"},
                    { fontName : "Kalam"},
                      { fontName : "Inter"},
        { fontName : "Roboto"},
          { fontName : "Fleur De Leah"},
            { fontName : "Alumini Sans Pinstripe"},
              { fontName : "Iceland"},
                { fontName : "Caveat"},
                  { fontName : "Homemade Apple"},
                    { fontName : "Kalam"},
    ])
    let changeName = (event) => {
      setUsername(event.target.value)
    }
  return (
    <div>
      <input type="text" onChange={changeName} value={username} placeholder='Enter your name..' />
      {fonts.map((val,index,array)=>{
        return(
          <p key={index} style={{fontFamily: `${val.fontName}`}}>{username}</p>
        )
      }
      )

      }
    </div>
  )
}

export default FontChanger