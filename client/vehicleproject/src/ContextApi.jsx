import React from 'react'
import { createContext } from 'react'
import { useState } from 'react'

export const customerContext=createContext()


function ContextApi({children}) {

    const [customerContextData,setCustomerContextData]=useState("")

  return (
    <div>
        <customerContext.Provider value={{customerContextData,setCustomerContextData}}>
            {children}
        </customerContext.Provider>
    </div>
  )
}

export default ContextApi