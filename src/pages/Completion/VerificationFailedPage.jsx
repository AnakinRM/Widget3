import Modal from '../../components/Modal'
import Button from '../../components/Button'
import Footer from '../../components/Footer'
import './VerificationPages.css'

function VerificationFailedPage() {
    return (
        <Modal showClose={true} onClose={() => { }}>
            <Modal.Content>
                <div className="verification-page verification-failed">
                    <h1 className="verification-title">Verification Failed</h1>

                    <div className="verification-icon failed-icon">
                        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                            {/* Error Circle */}
                            <circle cx="60" cy="60" r="50" fill="#EF4444" />
                            <circle cx="60" cy="60" r="42" fill="#FEF2F2" />

                            {/* X Mark */}
                            <path
                                d="M45 45 L75 75"
                                stroke="#EF4444"
                                strokeWidth="8"
                                strokeLinecap="round"
                            />
                            <path
                                d="M75 45 L45 75"
                                stroke="#EF4444"
                                strokeWidth="8"
                                strokeLinecap="round"
                            />

                            {/* Warning triangle */}
                            <path
                                d="M95 15 L105 32 L85 32 Z"
                                fill="#F59E0B"
                            />
                            <path
                                d="M95 21 L95 26"
                                stroke="white"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                            <circle cx="95" cy="29" r="1" fill="white" />
                        </svg>
                    </div>

                    <div className="verification-message">
                        <p className="verification-message-title">
                            We were unable to verify your business information.
                        </p>
                        <p className="verification-message-text">
                            Unfortunately, your KYB verification was not successful.<br />
                            Please contact our support team at <a href="mailto:contact@zk.me">contact@zk.me</a><br />
                            for more information about why your verification failed.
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

export default VerificationFailedPage
