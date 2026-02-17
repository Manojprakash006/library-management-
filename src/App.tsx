import { BrowserRouter } from 'react-router-dom'
import './App.css'
import AppRoutes from './routes/AppRoutes'
import { Toaster } from 'react-hot-toast'

function App() {
 

  return (
    <>

    <BrowserRouter>
            <AppRoutes/>
              {/* <Toaster position="top-right" reverseOrder={false} /> */}
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: "#363636",
                  color: "#fff",
                },
                success: {
                  duration: 3000,
                  style: {
                    background: "#0A0A0A",
                    color: "#fff",
                  },
                },
                error: {
                  duration: 4000,
                  style: {
                    background: "#0A0A0A",
                    color: "#fff",
                  },
                },
              }}
            />
      </BrowserRouter>
    </>
  )
}

export default App
