import './ReviewSummary.css'

function ReviewSummary({ summary }) {
    if (!summary) return null

    return (
        <div className="review-summary">
            <div className="review-summary-accent"></div>
            <div className="review-summary-body">
                <div className="review-summary-header">
                    <svg className="review-summary-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
                        <rect x="9" y="3" width="6" height="4" rx="1" />
                        <path d="M9 12h6" />
                        <path d="M9 16h6" />
                    </svg>
                    <span className="review-summary-title">Review Summary</span>
                </div>
                <div className="review-summary-content">
                    {summary}
                </div>
            </div>
        </div>
    )
}

export default ReviewSummary
