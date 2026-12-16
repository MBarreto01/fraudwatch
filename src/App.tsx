import './App.css'
import MetricCard from './components/MetricCard'
import { transactions } from './data/transactions'

function App() { // defines our main React component

  return ( // What React displays
    <>
    <h1>FraudWatch</h1>
    <h2>Dashboard</h2>
    <div className="metrics-container">
      <MetricCard title="Total Transactions" value={transactions.length}/>
      <MetricCard title="High Priority" value={(transactions.filter(transaction => transaction.riskScore >= 70 && 
                                                                                    transaction.reviewStatus === "Pending")).length}/>
      <MetricCard title="Pending Reviews" value={19}/>
      <MetricCard title="Resolved Alerts" value={12}/>
    </div>
    <p>Monitor transactions and review suspicious activity</p>
    </>
    
  )
}

export default App // Makes component available for other files to import