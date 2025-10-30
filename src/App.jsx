import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Menu from './components/Menu';
import { BrowserRouter, Routes, Route} from 'react-router'
import Home from './pages/Home';
import User from './pages/User';
import Transaction from './pages/Transaction';
import Service from './pages/Service';
import Payment from './pages/Payment';
import Member from './pages/Member';


function App() {
 

  return (
    <>
      <div className="App-content">
        <BrowserRouter>
        <Menu />
        <Routes>

          <Route path="/home" element={<Home />} />
          <Route path="/user" element={<User />} />
          <Route path="/transaction" element={<Transaction />} />
          <Route path="/service" element={<Service />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/member" element={<Member />} />
        </Routes>
        </BrowserRouter>
       
      </div>
    </>
  )
}

export default App
