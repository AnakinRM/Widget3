import './NoticeBox.css'

function NoticeBox({
    title = 'Notice',
    children,
    variant = 'info',
    action,
    className = ''
}) {
    const classes = [
        'notice-box',
        variant !== 'info' && variant,
        className
    ].filter(Boolean).join(' ')

    const getIcon = () => {
        if (variant === 'error') {
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="15" y1="9" x2="9" y2="15" />
                    <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
            )
        }
        if (variant === 'warning') {
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
            )
        }
        return (
            <svg viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
        )
    }

    return (
        <div className={classes}>
            <div className="notice-icon">
                {getIcon()}
            </div>
            <div className="notice-content">
                <div className="notice-header">
                    <div className="notice-title">{title}</div>
                    {action && <div className="notice-action">{action}</div>}
                </div>
                <div className="notice-text">{children}</div>
            </div>
        </div>
    )
}

export default NoticeBox
