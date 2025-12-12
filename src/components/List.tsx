import type { Ticket } from '../App'
import { Button } from './ui/button'
type prop = {
  queue: Ticket[],
  onUpdateStatus: (id: number, status: Ticket['status']) => void,
  onRemove: (id: number) => void
}

const List: React.FC<prop> = ({queue, onUpdateStatus, onRemove}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'waiting': return 'text-red-400 font-semibold'
      case 'in-progress': return 'text-blue-500 font-semibold'
      case 'resolved': return 'text-green-500 font-semibold'
      default: return 'text-oklch(0.8798 0.0534 91.7893, font-semibold);'
    }
  }

  return (
    <div className="max-w-2xl mx-auto mt-8 p-6 border border-gray-300 rounded-lg">
      <h2 className="text-3xl font-bold text-center my-8">Current Queue</h2>
      {queue.length === 0 ? (
        <p className="text-lg text-slate-400 text-center">No customer data.</p>
      ): (
        <div>
          {queue.map((customer) => (
            <div key={customer.id} className="bg-slate-700 flex justify-between mb-4 p-1 border rounded-lg">
              <div className="p-1 items-center pl-4">
                <h2 className="font-semibold text-xl">{customer.name}</h2>
                <p className="text-slate-400 text-lg" >{customer.issue}</p>
                <span className={getStatusColor(customer.status)}>{customer.status}</span>
              </div>
              <div className='items-center flex gap-2.5 pr-4'>
                {customer.status === 'waiting' && (
                  <Button size={'lg'}
                    onClick={() => onUpdateStatus(customer.id, 'in-progress')}>
                    Serve
                  </Button>
                )}
                {customer.status === 'in-progress' && (
                  <Button size={'lg'}
                    onClick={() => onUpdateStatus(customer.id, 'resolved')}>
                    Serve
                  </Button>
                )}
                <Button size='lg' variant={'destructive'} onClick={() => onRemove(customer.id)}>Remove</Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default List