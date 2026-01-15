import Modal from '../../components/Modal'
import Button from '../../components/Button'
import Footer from '../../components/Footer'
import './SuccessPage.css'

function SuccessPage() {
    return (
        <Modal showClose={true} onClose={() => { }}>
            <Modal.Content>
                <div className="success-page">
                    <h1 className="success-title">Submission Successful</h1>

                    <div className="success-icon">
                        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                            {/* Folder */}
                            <rect x="15" y="30" width="70" height="55" rx="6" fill="#0D9488" />
                            <rect x="15" y="25" width="30" height="10" rx="3" fill="#0D9488" />

                            {/* Documents inside */}
                            <rect x="25" y="40" width="50" height="35" rx="3" fill="white" />
                            <rect x="30" y="48" width="25" height="3" rx="1.5" fill="#0D9488" />
                            <rect x="30" y="55" width="40" height="2" rx="1" fill="#E5E7EB" />
                            <rect x="30" y="61" width="35" height="2" rx="1" fill="#E5E7EB" />
                            <rect x="30" y="67" width="40" height="2" rx="1" fill="#E5E7EB" />

                            {/* Magnifying glass */}
                            <circle cx="90" cy="75" r="22" fill="#0A7A70" />
                            <circle cx="90" cy="75" r="14" fill="white" />
                            <circle cx="90" cy="75" r="10" fill="#E0F7F5" />
                            <rect x="100" y="92" width="8" height="18" rx="2" transform="rotate(-45 100 92)" fill="#0A7A70" />
                        </svg>
                    </div>

                    <div className="success-message">
                        <p className="success-message-title">
                            All required documents have been successfully submitted.
                        </p>
                        <p className="success-message-text">
                            Your submission is being processed, and results will be sent to<br />
                            <a href="mailto:contact@zk.me">contact@zk.me</a> once completed.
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

export default SuccessPage
