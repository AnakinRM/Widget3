import { useNavigate } from 'react-router-dom'
import Modal from '../../components/Modal'
import Button from '../../components/Button'
import NoticeBox from '../../components/NoticeBox'
import Footer from '../../components/Footer'
import ReviewSummary from '../../components/ReviewSummary'
import { FieldStatusBadge, FieldReviewReason } from '../../components/FieldStatus'
import { useReview } from '../../context/ReviewContext'
import '../shared/StepPage.css'
import './DocumentUploadPage.css'

const documents = [
    {
        id: 1,
        key: 'certificateOfIncorporation',
        title: 'Certificate of Incorporation',
        required: true,
        description: 'Official proof that the company is legally incorporated, showing registration number and date.',
    },
    {
        id: 2,
        key: 'businessRegistrationCertificate',
        title: 'Business Registration Certificate',
        required: true,
        description: "Local business registration or license showing the company's registration number and validity.",
    },
    {
        id: 3,
        key: 'articlesOfAssociation',
        title: 'Articles of Association / Bylaws',
        required: false,
        description: 'The current constitutional document outlining governance, share capital, and decision-making rules.',
    },
    {
        id: 4,
        key: 'registerOfDirectors',
        title: 'Register of Directors',
        required: true,
        description: 'The latest list of directors or board members, including names, roles, and appointment dates issued by the company or registrar.',
    },
    {
        id: 5,
        key: 'registerOfShareholders',
        title: 'Register of Shareholders',
        required: true,
        description: 'The current document listing existing holders, share classes, and percentage ownership, including indirect holdings if applicable.',
    },
    {
        id: 6,
        key: 'ownershipDeclaration',
        title: 'Ownership & Controller and UBO Declaration',
        required: true,
        description: 'A company-issued declaration and control structure disclosing all Ultimate Beneficial Owners, along with a signed declaration.',
        highlight: true,
    },
    {
        id: 7,
        key: 'boardResolution',
        title: 'Board Resolution (Onboarding & Signatory Authorization)',
        required: false,
        description: 'A resolution authorizing KYB onboarding and naming the authorized signatory for account/agreement.',
    },
    {
        id: 8,
        key: 'proofOfAddress',
        title: 'Proof of Registered Address',
        required: false,
        description: "Recent address evidence, such as a recent utility bill, bank letter, or government notice. The document must show the logo name and address and should be issued within the last three months.",
    },
    {
        id: 9,
        key: 'taxRegistration',
        title: 'Tax Registration / Tax Identification Evidence',
        required: false,
        description: "An official document confirming the company's tax registration and tax identification number such as VAT, GST, or TIN/EIN.",
    },
]

function DocumentSection({ document, reviewStatus, showErrors = false }) {
    const hasIssue = reviewStatus?.status
    // Show error styling when showErrors is active and document is required
    const showValidationError = showErrors && document.required

    return (
        <div className={`document-section ${document.highlight ? 'highlight' : ''} ${hasIssue ? 'has-issue' : ''} ${showValidationError ? 'validation-error' : ''}`}>
            <div className="document-header">
                <div className="document-title-row">
                    <span className="document-title">
                        {document.id}. {document.title} {document.required && <span className="required">*</span>}
                    </span>
                    {hasIssue && <FieldStatusBadge status={reviewStatus.status} />}
                </div>
                <p className="document-description">{document.description}</p>
            </div>

            <div className={`upload-area ${showValidationError ? 'error' : ''}`}>
                <div className="upload-area-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                </div>
                <p className="upload-area-text">
                    Drag & drop files here, or <span className="link">click to upload</span>
                </p>
            </div>

            {/* Validation Error */}
            {showValidationError && (
                <span className="upload-error">This document is required.</span>
            )}

            {/* Review Issue */}
            {hasIssue && (
                <FieldReviewReason status={reviewStatus.status} reason={reviewStatus.reason} />
            )}
        </div>
    )
}

function DocumentUploadPage() {
    const navigate = useNavigate()
    const { reviewData, getFieldStatus, pendingCount, setShowIssuesModal, showErrors } = useReview()

    const handleBack = () => {
        navigate('/step3')
    }

    const handleContinue = () => {
        navigate('/success')
    }

    return (
        <Modal size="large" showClose={true} showBack={true} onBack={handleBack} onClose={() => { }}>
            <div className="step-page document-page">
                <div className="step-header">
                    <h1 className="step-title">Session 4 - Business Incorporation Documents</h1>
                </div>

                <div className="step-content">
                    <NoticeBox title="Notice">
                        Please upload clear, complete copies of your company's core incorporation and registration documents. These
                        documents are required solely for KYB due diligence and ongoing compliance reviews.
                    </NoticeBox>

                    <div className="upload-instructions">
                        <a href="#" className="upload-instructions-link">Upload Document Instructions</a>
                    </div>

                    <div className="upload-formats">
                        <p><strong>Formats:</strong> PDF / JPG / PNG</p>
                        <p><strong>Size:</strong> Up to 20 MB per file.</p>
                        <p><strong>Tip:</strong> Provide color scans or photos with all pages clearly visible, including stamps and signatures. If an exact
                            equivalent does not exist in your jurisdiction, upload the closest alternative and add a short note.</p>
                    </div>

                    {/* Review Summary */}
                    <ReviewSummary summary={reviewData.step4.reviewSummary} />

                    {documents.map((doc) => (
                        <DocumentSection
                            key={doc.id}
                            document={doc}
                            reviewStatus={reviewData.step4.documents[doc.key]}
                            showErrors={showErrors}
                        />
                    ))}
                </div>

                <div className="step-footer">
                    <Button block onClick={handleContinue}>Continue</Button>
                    <Footer />
                </div>
            </div>
        </Modal>
    )
}

export default DocumentUploadPage
