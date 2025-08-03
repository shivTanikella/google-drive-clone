import React from 'react'
import AddIcon from '@mui/icons-material/Add';
import '../../styles/SideIcons.css'

const index = () => {
  return (
    <div className='sideIcons'>
        <div className='sideIcons__top'>
            <img src='https://static.vecteezy.com/system/resources/previews/022/613/030/original/google-calendar-icon-logo-symbol-free-png.png' alt='Google Calender'/>
            <img src='https://pngate.com/wp-content/uploads/2025/03/google-meet-logo-main-icon-1.png' alt='Google Meet'/>
            <img src='https://w7.pngwing.com/pngs/924/833/png-transparent-google-maps-2020-icon-hd-logo.png' alr='Google Maps'/>
        </div>

        <hr/>

        <div className='sideIcons__plusIcons'>
            <AddIcon/>
        </div>
    </div>
  )
}

export default index