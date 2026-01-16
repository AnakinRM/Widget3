import './FieldStatus.css'

// Status badge component
export function FieldStatusBadge({ status }) {
    if (!status) return null

    const labels = {
        'needs-review': 'Needs Review',
        'rejected': 'Rejected (Replacement Required)',
        'modified': 'Modified',
    }

    return (
        <span className={`field-status ${status}`}>
            {status === 'needs-review' && (
                <svg className="field-status-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                </svg>
            )}
            {status === 'rejected' && (
                <svg className="field-status-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" />
                </svg>
            )}
            {status === 'modified' && (
                <svg className="field-status-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
            )}
            {labels[status]}
        </span>
    )
}

// Review reason box component
export function FieldReviewReason({ status, reason }) {
    if (!status || !reason) return null

    return (
        <div className={`field-review-reason ${status}`}>
            {status === 'needs-review' && (
                <svg className="field-review-reason-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
                </svg>
            )}
            {status === 'rejected' && (
                <svg className="field-review-reason-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" />
                </svg>
            )}
            {status === 'modified' && (
                <svg className="field-review-reason-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
            )}
            <span>{reason}</span>
        </div>
    )
}
