import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Modal from '../../components/Modal'
import Button from '../../components/Button'
import Badge from '../../components/Badge'
import NoticeBox from '../../components/NoticeBox'
import Footer from '../../components/Footer'
import '../shared/StepPage.css'
import './IdentityVerificationPage.css'

const initialControllers = [
    {
        id: 1,
        name: 'Alexander Trump Victor Stella',
        citizenship: 'Turkey',
        position: 'Director',
        status: 'not-started',
    },
    {
        id: 2,
        name: 'John Smith',
        citizenship: 'United States',
        position: 'CEO',
        status: 'in-progress',
    },
    {
        id: 3,
        name: 'Maria Garcia',
        citizenship: 'United Kingdom',
        position: 'CFO',
        status: 'submitted',
    },
    {
        id: 4,
        name: 'Chen Wei',
        citizenship: 'China',
        position: 'Director',
        status: 'action-required',
    },
]

function ControllerCard({ controller, index, onStatusChange }) {
    const getActionButton = () => {
        switch (controller.status) {
            case 'not-started':
                return (
                    <button
                        className="controller-action-btn start"
                        onClick={() => onStatusChange(controller.id, 'in-progress')}
                    >
                        Step 1 - Start Identity Verification
                    </button>
                )
            case 'in-progress':
                return (
                    <button
                        className="controller-action-btn start"
                        onClick={() => onStatusChange(controller.id, 'submitted')}
                    >
                        Step 2 - Start Address Verification
                    </button>
                )
            case 'submitted':
            case 'completed':
                return (
                    <button className="controller-action-btn completed" disabled>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Completed
                    </button>
                )
            case 'action-required':
                return (
                    <button
                        className="controller-action-btn start"
                        onClick={() => onStatusChange(controller.id, 'in-progress')}
                    >
                        Step 1 - Start Identity Verification
                    </button>
                )
            default:
                return null
        }
    }

    return (
        <div className="controller-card">
            <div className="controller-card-header">
                <span className="controller-card-title">Controller {index + 1}</span>
                <Badge status={controller.status} />
            </div>

            <div className="controller-card-info">
                <div className="controller-info-row">
                    <span className="controller-info-label">Name</span>
                    <span className="controller-info-value">{controller.name}</span>
                </div>
                <div className="controller-info-row">
                    <span className="controller-info-label">Citizenship</span>
                    <span className="controller-info-value">{controller.citizenship}</span>
                </div>
                <div className="controller-info-row">
                    <span className="controller-info-label">Position</span>
                    <span className="controller-info-value">{controller.position}</span>
                </div>
            </div>

            <div className="controller-card-action">
                {getActionButton()}
            </div>
        </div>
    )
}

function IdentityVerificationPage() {
    const navigate = useNavigate()
    const [controllers, setControllers] = useState(initialControllers)

    const handleBack = () => {
        navigate('/step2')
    }

    const handleContinue = () => {
        navigate('/step4')
    }

    const handleStatusChange = (id, newStatus) => {
        setControllers(controllers.map(c =>
            c.id === id ? { ...c, status: newStatus } : c
        ))
    }

    // Check if all controllers have submitted status
    const allSubmitted = controllers.every(c => c.status === 'submitted' || c.status === 'completed')

    return (
        <Modal size="large" showClose={true} showBack={true} onBack={handleBack} onClose={() => { }}>
            <div className="step-page verification-page">
                <div className="step-header">
                    <h1 className="step-title">Session 3 - Identity Verification for Controllers</h1>
                </div>

                <div className="step-content">
                    <NoticeBox title="Notice">
                        This step verifies the individuals who hold or exercise significant control over the business — <strong>Ultimate Beneficial
                            Owners (UBOs)</strong> and <strong>Senior Management Officials (SMOs)</strong>.
                        <br /><br />
                        Each controller completes identity verification (KYC) and proof of address (PoA) on their mobile device via a secure
                        link or QR code.
                    </NoticeBox>

                    <div className="how-it-works">
                        <div className="how-it-works-title">How it works</div>
                        <ol className="how-it-works-list">
                            <li data-number="1"><strong>Review controllers</strong> – Confirm each person's information.</li>
                            <li data-number="2"><strong>Send invitation</strong> – Share a secure link or let them scan a QR code to continue on mobile.</li>
                            <li data-number="3"><strong>Complete KYC & PoA</strong> – Each controller submits a government ID and recent proof of address.</li>
                            <li data-number="4"><strong>Track progress</strong> – Status will move from Not Started → In Progress → Submitted → Verified / Action Required.</li>
                            <li data-number="5"><strong>Proceed</strong> – Once all controllers are verified, continue to the next step.</li>
                        </ol>
                    </div>

                    <div className="why-required">
                        <div className="why-required-title">Why this is required</div>
                        <p className="why-required-text">
                            Verifying controllers supports <a href="#">AML/CFT</a>, <a href="#">sanctions</a>, and <a href="#">PEP</a> checks, ensuring compliance with beneficial ownership
                            regulations.
                        </p>
                    </div>

                    <div className="controllers-grid">
                        {controllers.map((controller, index) => (
                            <ControllerCard
                                key={controller.id}
                                controller={controller}
                                index={index}
                                onStatusChange={handleStatusChange}
                            />
                        ))}
                    </div>
                </div>

                <div className="step-footer">
                    <Button block onClick={handleContinue} disabled={!allSubmitted}>
                        Continue
                    </Button>
                    {!allSubmitted && (
                        <p className="footer-hint">All controllers must complete verification before proceeding.</p>
                    )}
                    <Footer />
                </div>
            </div>
        </Modal>
    )
}

export default IdentityVerificationPage
