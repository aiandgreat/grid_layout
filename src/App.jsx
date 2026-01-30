import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function TopBoxes(props) {
  return <div className="box-top pink">{props.name}</div>;
}
function BottomBoxes(props) {
  return <div className="box small-center peach">{props.text}</div>;
}

function App() {

  return (
    <div class="main-container">
        <div class="header">
            <div class="header-container"></div>
            <div class="header-container2">
              <div class="header-container2-content">Aian Jae</div>
              <div class="header-container2-content">Garcia</div>
            </div>
            <div class="header-container"></div>
        </div>

        <div class="body">
            <div class="body-container"></div>
            <div class="body-container2">
                <div class="body-container2-content"></div>
                <div class="body-container2-content"></div>
            </div>
        </div>

        <div class="footer">
            <div class="footer-container1"></div>
            <div class="footer-container2">C-PEITEL3</div>
            <div class="footer-container2">IT3A</div>
            <div class="footer-container1"></div>
        </div>
    </div>
  )
}

export default App