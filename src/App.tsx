import Form from './components/Form'
import List from './components/List'
import { useState } from 'react'

const App = () => {

  const [tickets, setTickets] = useState([])

  const addTicket = (customer) => {
    setTickets([...tickets, {...customer, id: Date.now(), status: 'waiting'}])
  }
  const updateStatus = (id, newStatus) => {

  }
  const removeTicket = (id) => {

  }

  return (
      <div className=''>
        <header>
          <h1 className='text-6xl text-center mt-[60px]'>Ticket Management System</h1>
          <p className='text-center mt-4 text-2xl text-slate-400'>Manage your tickets efficiently and effortlessly</p>  
        </header>

        <main className=''>
          <Form onAdd={addTicket}/>
          <List />
        </main>  
      
      </div>
  )
}

export default App