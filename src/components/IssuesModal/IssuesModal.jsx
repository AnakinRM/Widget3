import Button from '../Button'
import './IssuesModal.css'

function IssuesModal({ isOpen, issues, onClose }) {
    if (!isOpen) return null

    const statusLabels = {
        'needs-review': 'Needs Review',
        'rejected': 'Rejected',
        'modified': 'Modified',
    }

    return (
        <div className="issues-modal-overlay" onClick={onClose}>
            <div className="issues-modal" onClick={(e) => e.stopPropagation()}>
                <div className="issues-modal-header">
                    <div className="issues-modal-title">
                        <svg className="issues-modal-title-icon" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
                        </svg>
                        Review Issues
                    </div>
                    <button className="issues-modal-close" onClick={onClose}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                <div className="issues-modal-content">
                    {/* Overall Summary */}
                    <div className="issues-overall-summary">
                        <div className="issues-overall-summary-title">Overall Summary</div>
                        <p className="issues-overall-summary-text">
                            Your KYB application has been reviewed. Several items require your attention before we can proceed with verification.
                            Please address the flagged fields below, correct any inconsistencies, and resubmit the required documents.
                            Once all issues are resolved, your application will be re-evaluated.
                        </p>
                    </div>

                    <div className="issues-list">
                        {issues.map((issue, index) => (
                            <div key={index} className={`issue-item ${issue.status}`}>
                                <div className="issue-item-header">
                                    <span className="issue-item-session">{issue.session}</span>
                                    <span className={`issue-item-status ${issue.status}`}>
                                        {statusLabels[issue.status]}
                                    </span>
                                </div>
                                <div className="issue-item-field">{issue.field}</div>
                                <div className="issue-item-reason">{issue.reason}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="issues-modal-footer">
                    <Button onClick={onClose}>Got it</Button>
                </div>
            </div>
        </div>
    )
}

export function PendingCounter({ count, onClick }) {
    if (count === 0) return null

    return (
        <button className="pending-counter" onClick={onClick}>
            <svg className="pending-counter-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
            </svg>
            <span>Pending Changes</span>
            <span className="pending-counter-badge">{count}</span>
        </button>
    )
}

export default IssuesModal
