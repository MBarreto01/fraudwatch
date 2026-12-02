import './App.css'
import MetricCard from './components/MetricCard'

function App() { // defines our main React component

  return ( // What React displays
    <>
    <h1>FraudWatch</h1>
    <h2>Dashboard</h2>
    <div className="metrics-container">
      <MetricCard title="Total Transactions" value={120}/>
      <MetricCard title="High Priority" value={8}/>
      <MetricCard title="Pending Reviews" value={19}/>
      <MetricCard title="Resolved Alerts" value={12}/>
    </div>
    <p>Monitor transactions and review suspicious activity</p>
    </>
    
  )
}

export default App // Makes component available for other files to import