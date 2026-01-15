import './Footer.css'

function Footer() {
    return (
        <div className="footer">
            <div className="footer-logo">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="24" height="24" rx="4" fill="#0D9488" />
                    <path d="M7 12L10 15L17 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>
            <span className="footer-text">Powered by</span>
            <a href="https://zk.me" target="_blank" rel="noopener noreferrer" className="footer-link">
                zkMe
            </a>
        </div>
    )
}

export default Footer
