import { useNavigate } from 'react-router-dom'
import Modal from '../../components/Modal'
import Button from '../../components/Button'
import Footer from '../../components/Footer'
import './WelcomePage.css'

function WelcomePage() {
    const navigate = useNavigate()

    const handleContinue = () => {
        navigate('/login')
    }

    return (
        <Modal showClose={true} onClose={() => { }}>
            <Modal.Content>
                <div className="welcome-page">
                    <h1 className="welcome-title">Verify Your Business</h1>

                    <div className="welcome-icon">
                        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="80" height="80" rx="16" fill="#0D9488" />
                            <rect x="20" y="16" width="40" height="48" rx="4" fill="white" />
                            <rect x="26" y="24" width="20" height="3" rx="1.5" fill="#0D9488" />
                            <rect x="26" y="31" width="28" height="2" rx="1" fill="#E5E7EB" />
                            <rect x="26" y="37" width="28" height="2" rx="1" fill="#E5E7EB" />
                            <rect x="26" y="43" width="20" height="2" rx="1" fill="#E5E7EB" />
                            <rect x="26" y="49" width="24" height="2" rx="1" fill="#E5E7EB" />
                            <circle cx="54" cy="54" r="12" fill="#0D9488" stroke="white" strokeWidth="3" />
                            <path d="M49 54L52 57L59 50" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>

                    <h2 className="welcome-subtitle">Know-Your-Business (KYB)</h2>

                    <div className="welcome-description">
                        <p>
                            To determine your business eligibility, a KYB verification is required. The verification confirms your
                            company's legal registration and active status, screens UBOs and sanctions, and validates the signer's
                            authority.
                        </p>
                        <p>
                            Your business information is handled securely and stored under compliance-grade protection. No
                            sensitive documents or personal data are exposed.
                        </p>
                    </div>

                    <div className="welcome-consent">
                        <p>
                            By starting the KYB verification, you confirm that you are an authorized representative of the business and
                            consent to submit company information for due diligence and regulatory compliance purposes. You also
                            consent to allow zkMe to <a href="#">run a Business SBT</a> to the designated wallet and agree to zkMe's{' '}
                            <a href="#">Privacy Policy</a> and <a href="#">User Agreement</a>. If you include any individual data (e.g., UBOs or directors), you confirm
                            that the required notices and consents have been obtained.
                        </p>
                    </div>
                </div>
            </Modal.Content>

            <Modal.Footer>
                <Button block onClick={handleContinue}>Continue</Button>
                <Footer />
            </Modal.Footer>
        </Modal>
    )
}

export default WelcomePage
