
import './App.css'
import Invoices from './components/Invoices'
import Header from './components/layout/Header'

function App() {

  return (
    <>
        <Header/>
      <main className='px-8 md:px-16 bg-bg-main'>
        <Invoices/>
      </main>
    </>
  )
}

export default App
