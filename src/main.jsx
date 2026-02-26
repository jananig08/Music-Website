import { createRoot } from 'react-dom/client'
import './index.css'
import Routers from './Components/RouterComponents/Routers.jsx'
import Context from './Components/Context.jsx'
import SongContext from './Components/SongContext.jsx'

createRoot(document.getElementById('root')).render(
  <SongContext>
  <Context>
  <Routers/>
  </Context>
  </SongContext>
)
