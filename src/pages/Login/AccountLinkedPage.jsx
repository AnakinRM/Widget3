import Modal from '../../components/Modal'
import Button from '../../components/Button'
import Footer from '../../components/Footer'
import './AccountLinkedPage.css'

function AccountLinkedPage() {
    return (
        <Modal showClose={true} onClose={() => { }}>
            <Modal.Content>
                <div className="account-linked-page">
                    <h1 className="account-linked-title">Account Already Linked</h1>

                    <div className="account-linked-icon">
                        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            {/* Clipboard background */}
                            <rect x="20" y="15" width="60" height="70" rx="8" fill="#FDE68A" />
                            <rect x="30" y="8" width="40" height="16" rx="4" fill="#FBBF24" />

                            {/* Error circle */}
                            <circle cx="50" cy="55" r="25" fill="#FDA4AF" />
                            <circle cx="50" cy="55" r="18" fill="#FB7185" />

                            {/* X mark */}
                            <path d="M42 47L58 63M58 47L42 63" stroke="white" strokeWidth="4" strokeLinecap="round" />
                        </svg>
                    </div>

                    <div className="account-linked-description">
                        <p>This KYB application is already linked to another zkMe account:</p>
                        <p className="highlight">[BoundUserAccount]</p>
                        <p>You are currently logged in with a different zkMe account.</p>
                        <p>Please log out and login with this zkMe account to continue.</p>
                    </div>
                </div>
            </Modal.Content>

            <Modal.Footer>
                <Button block>Log Out</Button>
                <Footer />
            </Modal.Footer>
        </Modal>
    )
}

export default AccountLinkedPage
