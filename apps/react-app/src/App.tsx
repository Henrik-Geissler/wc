
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { MyComponent } from '@lux/react';

function App() {

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
      <MyComponent first="with" last="Input from React" >
        {"slot a"}
        {/* <MyComponent.middle>{"slot b"}</MyComponent.middle> */}
        </MyComponent>
        
      </div>
    </>
  )
}

export default App
