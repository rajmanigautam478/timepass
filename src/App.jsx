import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/footer'
import Herosection from './components/Herosection'
import Information from './components/Information'
import Crosoul from './components/Crosoul'


const App = () => {
  return (
    <div>
<Navbar></Navbar>

<Herosection></Herosection>
<Information></Information>
<Crosoul></Crosoul>
   
<Footer></Footer>


    </div>
  )
}

export default App