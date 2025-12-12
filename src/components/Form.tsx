import { useState } from "react"
import { Button } from "./ui/button"
import {FaUserPlus} from 'react-icons/fa'

type FormProps = {
  onAdd: (data: { name: string; issue: string }) => void
}

const Form: React.FC<FormProps> = ({ onAdd }) => {
  const [name, setName] = useState('')
  const [issue, setIssue] = useState('')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    //validations
    if (!name.trim() || !issue.trim()) return
    onAdd({ name, issue })
    setName('')
    setIssue('')
  }

  return (
    <div className="max-w-md mx-auto mt-8 border border-gray-300 rounded-lg p-6">
      <form className="space-y-6" onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold mb-4 text-center">Add to queue</h2>
        <div>
          <input
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
          placeholder="Customer's name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          />
        </div>

      <div>
        <select
        className="w-full px-4 py-2 border border-gray-300 rounded-md"
        value={issue}
        onChange={(e) => setIssue(e.target.value)}
        >
          <option value="">Select Service</option>
          <option value="consultataion">Consultation</option>
          <option value="payment">Payment</option>
          <option value="service">Service</option>
        </select>
      </div>
      <Button
        type="submit"
        className="w-full flex items-center justify-center gap-2 text-white font-semibold py-2 rounded-md"
      >
        <FaUserPlus />
        Add Customer
      </Button>
      </form>
    </div>
  )
}

export default Form