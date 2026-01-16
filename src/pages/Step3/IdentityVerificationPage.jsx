import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Modal from '../../components/Modal'
import Button from '../../components/Button'
import NoticeBox from '../../components/NoticeBox'
import Footer from '../../components/Footer'
import ReviewSummary from '../../components/ReviewSummary'
import QRVerificationModal from '../../components/QRVerificationModal'
import { FieldStatusBadge } from '../../components/FieldStatus'
import { PendingCounter } from '../../components/IssuesModal'
import { useReview } from '../../context/ReviewContext'
import '../shared/StepPage.css'
import './IdentityVerificationPage.css'

function ControllerCard({ controller, reviewStatus, verificationState, onOpenModal }) {
    const hasKycIssue = reviewStatus?.kyc
    const hasPoaIssue = reviewStatus?.poa
    const hasAnyIssue = hasKycIssue || hasPoaIssue

    // Check if verification has been completed for issues
    const kycVerified = verificationState?.kycDone
    const poaVerified = verificationState?.poaDone

    // Determine the current display status
    const getDisplayStatus = () => {
        if (!hasAnyIssue) return controller.status

        // If both issues exist
        if (hasKycIssue && hasPoaIssue) {
            if (kycVerified && poaVerified) return 'submitted'
            if (kycVerified && !poaVerified) return 'in-progress'
            return 'resubmission-required'
        }

        // If only KYC issue
        if (hasKycIssue && !hasPoaIssue) {
            return kycVerified ? 'submitted' : 'resubmission-required'
        }

        // If only PoA issue
        if (hasPoaIssue && !hasKycIssue) {
            return poaVerified ? 'submitted' : 'resubmission-required'
        }

        return controller.status
    }

    const displayStatus = getDisplayStatus()

    const getActionButton = () => {
        // If both issues and both verified - Completed
        if (hasKycIssue && hasPoaIssue && kycVerified && poaVerified) {
            return (
                <button className="controller-action-btn completed" disabled>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Completed
                </button>
            )
        }

        // If both issues and KYC verified but not PoA - Show Step 2
        if (hasKycIssue && hasPoaIssue && kycVerified && !poaVerified) {
            return (
                <button
                    className="controller-action-btn start"
                    onClick={() => onOpenModal(controller.id, 'poa')}
                >
                    Step 2 - Start Address Verification
                </button>
            )
        }

        // If both issues and nothing verified - Show Step 1
        if (hasKycIssue && hasPoaIssue && !kycVerified) {
            return (
                <button
                    className="controller-action-btn start"
                    onClick={() => onOpenModal(controller.id, 'kyc')}
                >
                    Step 1 - Start Identity Verification
                </button>
            )
        }

        // If only KYC issue
        if (hasKycIssue && !hasPoaIssue) {
            if (kycVerified) {
                return (
                    <button className="controller-action-btn completed" disabled>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Completed
                    </button>
                )
            }
            return (
                <button
                    className="controller-action-btn start"
                    onClick={() => onOpenModal(controller.id, 'kyc')}
                >
                    Step 1 - Start Identity Verification
                </button>
            )
        }

        // If only PoA issue
        if (hasPoaIssue && !hasKycIssue) {
            if (poaVerified) {
                return (
                    <button className="controller-action-btn completed" disabled>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Completed
                    </button>
                )
            }
            return (
                <button
                    className="controller-action-btn start"
                    onClick={() => onOpenModal(controller.id, 'poa')}
                >
                    Step 2 - Start Address Verification
                </button>
            )
        }

        // Normal flow (no issues)
        switch (controller.status) {
            case 'not-started':
                return (
                    <button
                        className="controller-action-btn start"
                        onClick={() => onOpenModal(controller.id, 'kyc')}
                    >
                        Step 1 - Start Identity Verification
                    </button>
                )
            case 'in-progress':
                return (
                    <button
                        className="controller-action-btn start"
                        onClick={() => onOpenModal(controller.id, 'poa')}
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
            default:
                return null
        }
    }

    // Determine if any issue is rejected (for overall styling)
    const hasRejectedIssue = (reviewStatus?.kyc?.status === 'rejected') || (reviewStatus?.poa?.status === 'rejected')

    // Determine badge status
    const getBadgeStatus = () => {
        // If all verifications done, show submitted
        if (displayStatus === 'submitted') return 'submitted'
        if (displayStatus === 'in-progress') return 'in-progress'
        if (hasRejectedIssue) return 'rejected-replacement'
        if (hasAnyIssue) return 'resubmission-required'
        return controller.status
    }

    // Get issue message and determine if it's been modified
    const getIssueDisplay = (type, issueData, isVerified) => {
        if (!issueData) return null

        const prefix = type === 'kyc' ? 'Identity Verification' : 'Address Verification'
        const statusClass = isVerified ? 'modified' : issueData.status

        let message
        if (issueData.status === 'rejected') {
            message = `${prefix} Rejected: ${issueData.reason}`
        } else {
            message = `${prefix} Resubmission Required: ${issueData.reason}`
        }

        return (
            <div className={`controller-issue ${type} ${statusClass}`}>
                <svg className="issue-icon" viewBox="0 0 24 24" fill="currentColor">
                    {isVerified ? (
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    ) : (
                        <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
                    )}
                </svg>
                <span>{message}</span>
            </div>
        )
    }

    // Determine card styling based on current state
    const getCardClassName = () => {
        let className = 'controller-card'

        if (displayStatus === 'submitted') {
            // All done - no special styling
            return className
        }

        if (hasAnyIssue) {
            // Check if any issues still need action
            const kycNeedsAction = hasKycIssue && !kycVerified
            const poaNeedsAction = hasPoaIssue && !poaVerified

            if (kycNeedsAction || poaNeedsAction) {
                className += ' has-issues'
                if (hasRejectedIssue && (
                    (reviewStatus?.kyc?.status === 'rejected' && !kycVerified) ||
                    (reviewStatus?.poa?.status === 'rejected' && !poaVerified)
                )) {
                    className += ' has-rejected'
                }
            }
        }

        return className
    }

    return (
        <div className={getCardClassName()}>
            <div className="controller-card-header">
                <span className="controller-card-title">Controller {controller.index + 1}</span>
                <FieldStatusBadge status={getBadgeStatus()} />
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

            {/* Review Issues - show even after modification */}
            {hasAnyIssue && (
                <div className="controller-review-issues">
                    {getIssueDisplay('kyc', reviewStatus?.kyc, kycVerified)}
                    {getIssueDisplay('poa', reviewStatus?.poa, poaVerified)}
                </div>
            )}
        </div>
    )
}

function IdentityVerificationPage() {
    const navigate = useNavigate()
    const { reviewData, pendingCount, setShowIssuesModal } = useReview()

    // Use controllers from review data
    const [controllers, setControllers] = useState(
        reviewData.step3.controllers.map((c, i) => ({
            id: i + 1,
            index: i,
            name: c.name,
            citizenship: c.citizenship,
            position: c.position,
            status: c.kyc || c.poa ? 'resubmission-required' : 'submitted',
        }))
    )

    // Track verification state per controller
    const [verificationState, setVerificationState] = useState(
        reviewData.step3.controllers.reduce((acc, _, i) => {
            acc[i + 1] = { kycDone: false, poaDone: false }
            return acc
        }, {})
    )

    // QR Modal state
    const [qrModal, setQrModal] = useState({
        isOpen: false,
        controllerId: null,
        type: null, // 'kyc' or 'poa'
    })

    const [showIntro, setShowIntro] = useState(true)

    const handleBack = () => {
        navigate('/step2')
    }

    const handleContinue = () => {
        navigate('/step4')
    }

    const handleOpenModal = (controllerId, type) => {
        setQrModal({
            isOpen: true,
            controllerId,
            type,
        })
    }

    const handleCloseModal = () => {
        setQrModal({
            isOpen: false,
            controllerId: null,
            type: null,
        })
    }

    const handleVerificationComplete = () => {
        const { controllerId, type } = qrModal

        setVerificationState(prev => ({
            ...prev,
            [controllerId]: {
                ...prev[controllerId],
                [type === 'kyc' ? 'kycDone' : 'poaDone']: true,
            }
        }))
    }

    // Get current controller for modal
    const getCurrentController = () => {
        if (!qrModal.controllerId) return null
        return controllers.find(c => c.id === qrModal.controllerId)
    }

    // Check if all controllers with issues have been resolved
    const allIssuesResolved = () => {
        return reviewData.step3.controllers.every((c, i) => {
            const state = verificationState[i + 1]
            const hasKycIssue = c.kyc
            const hasPoaIssue = c.poa

            if (!hasKycIssue && !hasPoaIssue) return true // No issues
            if (hasKycIssue && !state?.kycDone) return false
            if (hasPoaIssue && !state?.poaDone) return false
            return true
        })
    }

    const allSubmitted = allIssuesResolved()

    const currentController = getCurrentController()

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

                    <div className="how-it-works-section">
                        <div
                            className="section-toggle"
                            onClick={() => setShowIntro(!showIntro)}
                            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', fontWeight: 600 }}
                        >
                            <span>{showIntro ? 'Hide Instructions' : 'Show Instructions'}</span>
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                style={{ transform: showIntro ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
                            >
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </div>

                        {showIntro && (
                            <>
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
                            </>
                        )}
                    </div>

                    <div className="controllers-grid">
                        {controllers.map((controller) => (
                            <ControllerCard
                                key={controller.id}
                                controller={controller}
                                reviewStatus={reviewData.step3.controllers[controller.index]}
                                verificationState={verificationState[controller.id]}
                                onOpenModal={handleOpenModal}
                            />
                        ))}
                    </div>
                </div>

                <div className="step-footer">
                    <Button block onClick={handleContinue} disabled={!allSubmitted}>
                        Continue
                    </Button>
                    <Footer />
                </div>
            </div>

            {/* QR Verification Modal */}
            <QRVerificationModal
                isOpen={qrModal.isOpen}
                onClose={handleCloseModal}
                personName={currentController?.name || ''}
                type={qrModal.type}
                onVerificationComplete={handleVerificationComplete}
            />
        </Modal>
    )
}

export default IdentityVerificationPage
