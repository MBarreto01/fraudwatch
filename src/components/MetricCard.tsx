import './MetricCard.css'

interface MetricCardProps {
    title: string;
    value: number;
}

function MetricCard(props: MetricCardProps) {
    return <div className="metric-card">
        <h3>{props.title}</h3>
        <p>{props.value}</p>
    </div>
    

}

export default MetricCard