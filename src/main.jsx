import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

//createRoot for react to control what's inside that box
//.render() to show the content inside the parentheses. 
createRoot(document.getElementById('root')).render(
  <StrictMode> {/* A helper that looks for mistakes while I'm developing. It adds nothing visible to the page. */}
    <App />
  </StrictMode>,

)

