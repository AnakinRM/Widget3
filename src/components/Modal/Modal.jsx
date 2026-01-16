import { useReview } from '../../context/ReviewContext'
import { PendingCounter } from '../IssuesModal'
import '../IssuesModal/IssuesModal.css'
import './Modal.css'

function Modal({
    children,
    size = 'default',
    showClose = true,
    showBack = false,
    onClose,
    onBack,
    className = ''
}) {
    const { pendingCount, setShowIssuesModal } = useReview()

    const containerClasses = [
        'modal-container',
        size !== 'default' && size,
        className
    ].filter(Boolean).join(' ')

    return (
        <div className="modal-overlay">
            <div className={containerClasses}>
                {showBack && (
                    <button className="modal-back" onClick={onBack} aria-label="Go back">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="15 18 9 12 15 6"></polyline>
                        </svg>
                    </button>
                )}
                {showClose && (
                    <button className="modal-close" onClick={onClose} aria-label="Close modal">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                )}
                {children}
            </div>
            {/* Pending Changes button positioned relative to modal-container */}
            <PendingCounter
                count={pendingCount}
                onClick={() => setShowIssuesModal(true)}
            />
        </div>
    )
}

function ModalContent({ children, scrollable = false, className = '' }) {
    const classes = [
        'modal-content',
        scrollable && 'scrollable',
        className
    ].filter(Boolean).join(' ')

    return <div className={classes}>{children}</div>
}

function ModalFooter({ children, className = '' }) {
    return <div className={`modal-footer ${className}`}>{children}</div>
}

Modal.Content = ModalContent
Modal.Footer = ModalFooter

export default Modal
