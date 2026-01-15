import './Badge.css'

function Badge({ status = 'not-started', children }) {
    const statusText = {
        'not-started': 'Not Started',
        'in-progress': 'In Progress',
        'submitted': 'Submitted',
        'action-required': 'Action Required',
        'completed': 'Completed',
        'verified': 'Verified'
    }

    return (
        <span className={`badge badge-${status}`}>
            {children || statusText[status] || status}
        </span>
    )
}

export default Badge
