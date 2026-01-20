
import Navbar from './assets/Component/Navbar'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Home from './assets/Component/Home'
import Abouts from './assets/Component/Abouts'
import Service from './assets/Component/Service'
import Contacts from './assets/Component/Contacts'

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<Abouts />} />
        <Route path='/service' element={<Service />} />
        <Route path='/contact' element={<Contacts />} />
      </Routes>
    </Router>
  )
}

export default App;