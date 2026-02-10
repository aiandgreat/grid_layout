import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function TopBoxes(props) {
  return <div className="header-container2-content">{props.name}</div>;
}
function BottomBoxes(props) {
  return <div className="footer-container2">{props.text}</div>;
}

function App() {

  return (
    <div class="main-container">
        <div class="header">
            <div class="header-container"></div>
            <div class="header-container2">
              <TopBoxes name="Aian Jae" />
              <TopBoxes name="Garcia" />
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
            <BottomBoxes text="C-PEITEL3" />
            <BottomBoxes text="IT3A" />
            <div class="footer-container1"></div>
        </div>
    </div>
  )
}

export default App