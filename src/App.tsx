// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import  React from 'react'
import User from './components/user'

import './App.css'
 type Prop = {
    name:string;
     age:number;
  
 };
function App()  {
 

  return (
    <div>
    <h1>App component</h1>
 
       <User  data={{name:'anil', age:20}}/>
    </div>
  );
}

export default App
