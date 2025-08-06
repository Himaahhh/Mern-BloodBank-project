import React from 'react' ;
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import Add from './components/Add';
import Edit from './components/Edit';
import Show from './components/Show';
import Login from './components/login';
import { ToastContainer } from 'react-toastify';



const App = () => {
  return (
    <div>
      <ToastContainer
       position="bottom-left" autoClose={1000} hideProgressBar={false} newestOnTop={false} 
      closeOnClick pauseOnHover draggable />
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/add' element={<Add/>}/>
         <Route path='/show' element={<Show/>}/>
        <Route path='/edit/:id' element={<Edit/>}/>
        <Route path='login' element={<Login/>}/>


      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App ;