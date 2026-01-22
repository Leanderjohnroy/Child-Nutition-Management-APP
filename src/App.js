// import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router';
import Login from './Login';
import Signin from './Signin';
import Home from './Home';
import NavigationBar from './Navbar';
import ChildCard from './ChildCard';
import Profile from './Profile';
import Food from './Food';
import About from './About';
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  
  return (
    <div className="App">

    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Login/>}></Route>
      <Route path='/Signin' element={<Signin/>}></Route>
      {/* <Route path='/Home' element={<Home/>}></Route>
      <Route path='/ChildCard' element={<ChildCard/>}></Route> */}

      <Route path="/Home" element={<><NavigationBar /><Home /></>} />
      <Route path="/ChildCard" element={ <><NavigationBar /><ChildCard /></>} />
      <Route path="/Profile" element={ <><NavigationBar /><Profile /></>} />
      <Route path="/Food" element={ <><NavigationBar /><Food /></>} />
      <Route path="/About" element={ <><NavigationBar /><About /></>} />



    </Routes>
    </BrowserRouter>
      
    </div>
  );
}

export default App;
