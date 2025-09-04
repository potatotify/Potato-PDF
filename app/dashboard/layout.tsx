import { ClerkLoaded } from '@clerk/nextjs'
import React from 'react'
import Header from '../../Components/Header'

function Dashboardlayout({children}: {children: React.ReactNode}) {
  return (
    <ClerkLoaded>

    <div>
        <Header/>
        {children}
      
    </div>
    </ClerkLoaded>
  )
}

export default Dashboardlayout
