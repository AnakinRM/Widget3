import Modal from '../../components/Modal'
import Button from '../../components/Button'
import Footer from '../../components/Footer'
import './VerificationPages.css'

function VerificationPassedPage() {
    return (
        <Modal showClose={true} onClose={() => { }}>
            <Modal.Content>
                <div className="verification-page verification-passed">
                    <h1 className="verification-title">Verification Passed</h1>

                    <div className="verification-icon passed-icon">
                        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                            {/* Success Circle */}
                            <circle cx="60" cy="60" r="50" fill="#10B981" />
                            <circle cx="60" cy="60" r="42" fill="#ECFDF5" />

                            {/* Checkmark */}
                            <path
                                d="M40 60 L52 72 L80 44"
                                stroke="#10B981"
                                strokeWidth="8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                fill="none"
                            />

                            {/* Shield badge */}
                            <path
                                d="M90 20 L90 35 C90 42 85 48 78 50 L90 50 C97 48 102 42 102 35 L102 20 L96 22 L90 20Z"
                                fill="#0D9488"
                            />
                            <path
                                d="M93 28 L95 30 L99 26"
                                stroke="white"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                fill="none"
                            />
                        </svg>
                    </div>

                    <div className="verification-message">
                        <p className="verification-message-title">
                            🎉 Congratulations! Your business verification is complete.
                        </p>
                        <p className="verification-message-text">
                            Your KYB verification has been successfully completed.<br />
                            You can now proceed to use all features of the platform.
                        </p>
                    </div>
                </div>
            </Modal.Content>

            <Modal.Footer>
                <Button block>Back to DappName</Button>
                <Footer />
            </Modal.Footer>
        </Modal>
    )
}

export default VerificationPassedPage
