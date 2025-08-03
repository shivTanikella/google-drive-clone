import { useState } from 'react';
import './App.css';
import Header from './components/header'
import Sidebar from './components/sidebar'
import FilesView from './components/filesView/FilesView';
import SideIcons from './components/sideicons'
import GDriveLogo from './media/google-drive-icon.png'
import {auth,provider} from './firebase'
import { signInWithPopup } from 'firebase/auth'

function App() {
  const [user, setUser]=useState()

  const handleLogin=()=>{
    if (!user){
      signInWithPopup(auth, provider).then((result)=>{
        setUser(result.user)
      })
    }
  }
  
  return (
    <div className="App">
      {
        user ? (
          <>
            <Header userPhoto={user.photoURL} />
            <div className='app__main'>
              <Sidebar/>
              <FilesView/>
              <SideIcons/>
            </div>
          </>
        ) :
        (
          <div className='app__login'>
            <img src={GDriveLogo} alr="Google Drive"/>
            <button onClick={handleLogin}>Log in to Google Drive</button>
          </div>
        )
      }
    </div>
  )
}

export default App;