import { useEffect } from 'react'
import Footer from '../Footer'
import './QRVerificationModal.css'

// QR Code placeholder - using a simple SVG pattern that looks like a QR code
const QRCodeImage = () => (
    <svg viewBox="0 0 200 200" className="qr-code-svg">
        {/* Corner squares */}
        <rect x="10" y="10" width="50" height="50" rx="8" fill="currentColor" />
        <rect x="18" y="18" width="34" height="34" rx="4" fill="white" />
        <rect x="26" y="26" width="18" height="18" rx="2" fill="currentColor" />

        <rect x="140" y="10" width="50" height="50" rx="8" fill="currentColor" />
        <rect x="148" y="18" width="34" height="34" rx="4" fill="white" />
        <rect x="156" y="26" width="18" height="18" rx="2" fill="currentColor" />

        <rect x="10" y="140" width="50" height="50" rx="8" fill="currentColor" />
        <rect x="18" y="148" width="34" height="34" rx="4" fill="white" />
        <rect x="26" y="156" width="18" height="18" rx="2" fill="currentColor" />

        {/* Center logo area */}
        <rect x="75" y="75" width="50" height="50" rx="8" fill="currentColor" />
        <rect x="83" y="83" width="34" height="34" rx="4" fill="white" />
        <rect x="91" y="91" width="18" height="18" rx="2" fill="currentColor" />

        {/* Random dots pattern */}
        <rect x="70" y="20" width="8" height="8" fill="currentColor" />
        <rect x="85" y="20" width="8" height="8" fill="currentColor" />
        <rect x="100" y="20" width="8" height="8" fill="currentColor" />
        <rect x="115" y="20" width="8" height="8" fill="currentColor" />

        <rect x="70" y="35" width="8" height="8" fill="currentColor" />
        <rect x="100" y="35" width="8" height="8" fill="currentColor" />
        <rect x="115" y="35" width="8" height="8" fill="currentColor" />

        <rect x="70" y="50" width="8" height="8" fill="currentColor" />
        <rect x="85" y="50" width="8" height="8" fill="currentColor" />
        <rect x="115" y="50" width="8" height="8" fill="currentColor" />

        <rect x="20" y="70" width="8" height="8" fill="currentColor" />
        <rect x="35" y="70" width="8" height="8" fill="currentColor" />
        <rect x="50" y="70" width="8" height="8" fill="currentColor" />

        <rect x="20" y="85" width="8" height="8" fill="currentColor" />
        <rect x="50" y="85" width="8" height="8" fill="currentColor" />

        <rect x="20" y="100" width="8" height="8" fill="currentColor" />
        <rect x="35" y="100" width="8" height="8" fill="currentColor" />
        <rect x="50" y="100" width="8" height="8" fill="currentColor" />

        <rect x="20" y="115" width="8" height="8" fill="currentColor" />
        <rect x="35" y="115" width="8" height="8" fill="currentColor" />

        <rect x="135" y="70" width="8" height="8" fill="currentColor" />
        <rect x="150" y="70" width="8" height="8" fill="currentColor" />
        <rect x="165" y="70" width="8" height="8" fill="currentColor" />
        <rect x="180" y="70" width="8" height="8" fill="currentColor" />

        <rect x="135" y="85" width="8" height="8" fill="currentColor" />
        <rect x="165" y="85" width="8" height="8" fill="currentColor" />
        <rect x="180" y="85" width="8" height="8" fill="currentColor" />

        <rect x="135" y="100" width="8" height="8" fill="currentColor" />
        <rect x="150" y="100" width="8" height="8" fill="currentColor" />
        <rect x="180" y="100" width="8" height="8" fill="currentColor" />

        <rect x="135" y="115" width="8" height="8" fill="currentColor" />
        <rect x="165" y="115" width="8" height="8" fill="currentColor" />

        <rect x="70" y="135" width="8" height="8" fill="currentColor" />
        <rect x="85" y="135" width="8" height="8" fill="currentColor" />
        <rect x="100" y="135" width="8" height="8" fill="currentColor" />
        <rect x="115" y="135" width="8" height="8" fill="currentColor" />

        <rect x="70" y="150" width="8" height="8" fill="currentColor" />
        <rect x="100" y="150" width="8" height="8" fill="currentColor" />

        <rect x="70" y="165" width="8" height="8" fill="currentColor" />
        <rect x="85" y="165" width="8" height="8" fill="currentColor" />
        <rect x="100" y="165" width="8" height="8" fill="currentColor" />
        <rect x="115" y="165" width="8" height="8" fill="currentColor" />

        <rect x="135" y="135" width="8" height="8" fill="currentColor" />
        <rect x="150" y="135" width="8" height="8" fill="currentColor" />
        <rect x="165" y="135" width="8" height="8" fill="currentColor" />
        <rect x="180" y="135" width="8" height="8" fill="currentColor" />

        <rect x="135" y="150" width="8" height="8" fill="currentColor" />
        <rect x="165" y="150" width="8" height="8" fill="currentColor" />

        <rect x="135" y="165" width="8" height="8" fill="currentColor" />
        <rect x="150" y="165" width="8" height="8" fill="currentColor" />
        <rect x="180" y="165" width="8" height="8" fill="currentColor" />

        <rect x="135" y="180" width="8" height="8" fill="currentColor" />
        <rect x="165" y="180" width="8" height="8" fill="currentColor" />
        <rect x="180" y="180" width="8" height="8" fill="currentColor" />
    </svg>
)

function QRVerificationModal({ isOpen, onClose, personName, type, onVerificationComplete }) {
    const title = type === 'kyc'
        ? 'Scan To Start Identity Verification'
        : 'Scan To Start Address Verification'

    const footerText = type === 'kyc'
        ? 'This link contains an one-time verification link.'
        : 'This link contains an one-time verification link.\nPlease sign in with the same email used for Identity Verification.'

    // Handle escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose()
            }
        }
        document.addEventListener('keydown', handleEscape)
        return () => document.removeEventListener('keydown', handleEscape)
    }, [isOpen, onClose])

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        return () => {
            document.body.style.overflow = ''
        }
    }, [isOpen])

    if (!isOpen) return null

    const handleQRClick = () => {
        onVerificationComplete()
        onClose()
    }

    const handleCopyLink = () => {
        // Simulate copy to clipboard
        const link = `https://verify.zk.me/${type}/${encodeURIComponent(personName)}`
        navigator.clipboard.writeText(link).then(() => {
            alert('Link copied to clipboard!')
        }).catch(() => {
            alert('Failed to copy link')
        })
    }

    return (
        <div className="qr-modal-overlay" onClick={onClose}>
            <div className="qr-modal" onClick={(e) => e.stopPropagation()}>
                <button className="qr-modal-close" onClick={onClose}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>

                <h2 className="qr-modal-title">{title}</h2>

                <div className="qr-person-badge">
                    {personName}
                </div>

                <div
                    className="qr-code-container"
                    onClick={handleQRClick}
                    title="Click to simulate verification completion"
                >
                    <QRCodeImage />
                </div>

                <button className="qr-copy-link-btn" onClick={handleCopyLink}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    Copy link
                </button>

                <p className="qr-footer-text">
                    {footerText.split('\n').map((line, i) => (
                        <span key={i}>
                            {line}
                            {i < footerText.split('\n').length - 1 && <br />}
                        </span>
                    ))}
                </p>

                <Footer />
            </div>
        </div>
    )
}

export default QRVerificationModal
