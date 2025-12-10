import Form from './components/Form'
import List from './components/List'
import { useState } from 'react'

export type Ticket = {
  name: string
  issue: string
  id: number
  status: 'waiting' | 'in-progress' | 'resolved'
}  
const App = () => {
  const [tickets, setTickets] = useState<Ticket[]>([4]);

  const addTicket = (customer: Omit<Ticket, 'id' | 'status'>) => {
    setTickets([...tickets, { ...customer, id: Date.now(), status: 'waiting' }]);
  }
  const updateStatus = (id: number, newStatus: Ticket['status']) => {
    setTickets(tickets.map(customer => {
      return customer.id === id ? {...customer, status: newStatus} : customer
    }))
  }

  const removeTicket = (id: number) => {
    setTickets(tickets.filter(customer => customer.id !== id))
  }

  return (
      <div className=''>
        <header>
          <h1 className='text-6xl text-center mt-[60px]'>Ticket Management System</h1>
          <p className='text-center mt-4 text-2xl text-slate-400'>Manage your tickets efficiently and effortlessly</p>  
        </header>

        <main className="flex justify-center gap-6 mt-8">
          <div className="w-full max-w-md">
            <Form onAdd={addTicket}/>
          </div>
          <div className="w-full max-w-2xl">
            <List queue={tickets} onUpdateStatus={updateStatus} onRemove={removeTicket}/>
          </div>
        </main>
      
      </div>
  )
}

export default App