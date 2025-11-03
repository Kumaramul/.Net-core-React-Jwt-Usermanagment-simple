import './App.css';
import {Route,   Routes} from 'react-router-dom';
import AddUser from './components/AddUser';
import LoginUser from './components/LoginUser';
import Welcome from './components/Welcome';

import Navbar from './components/Navbar';
import { BrowserRouter } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
      
      <Route path="/" element={
            <AddUser />
      } />
       <Route path="/welcome" element={
            <Welcome />
      } />
       <Route path="/login" element={
            <LoginUser />
       } />


       </Routes>
    </BrowserRouter>
  );
}

export default App;
