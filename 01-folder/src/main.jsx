// import { StrictMode } from 'react' // To check my app for common mistakes we use StrictMode
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

/*
createRoot() => Give React control of that container
*/

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )

// createRoot(document.getElementById('root')).render(
//     <App />
// )

createRoot(document.getElementById('root')).render(
    App()
)