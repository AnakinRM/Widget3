import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Modal from '../../components/Modal'
import Button from '../../components/Button'
import Input from '../../components/Input'
import Select from '../../components/Select'
import NoticeBox from '../../components/NoticeBox'
import Footer from '../../components/Footer'
import { FieldStatusBadge, FieldReviewReason } from '../../components/FieldStatus'
import { PendingCounter } from '../../components/IssuesModal'
import ReviewSummary from '../../components/ReviewSummary'
import { useReview } from '../../context/ReviewContext'
import '../shared/StepPage.css'
import './BusinessInfoPage.css'

const countryOptions = [
    { value: 'china', label: 'China' },
    { value: 'usa', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'hk', label: 'Hong Kong' },
    { value: 'sg', label: 'Singapore' },
]

const entityTypeOptions = [
    { value: 'private_limited', label: 'Private Limited Company (Ltd / Pte. Ltd.)' },
    { value: 'public_limited', label: 'Public Limited Company (PLC)' },
    { value: 'partnership', label: 'Partnership' },
    { value: 'sole_proprietorship', label: 'Sole Proprietorship' },
    { value: 'non_profit', label: 'Non-profit (CLG/Charity/Foundation)' },
    { value: 'others', label: 'Others' },
]

const industryOptions = [
    { value: 'A', label: 'Agriculture, forestry and fishing' },
    { value: 'J', label: 'Information and communication' },
    { value: 'K', label: 'Financial and insurance activities' },
    { value: 'others', label: 'Others' },
]

function BusinessInfoPage() {
    const navigate = useNavigate()
    const { getFieldStatus, markAsModified, reviewData, setShowIssuesModal, pendingCount, showErrors } = useReview()

    // Show issues modal when entering Step 1 (after login)
    useEffect(() => {
        setShowIssuesModal(true)
    }, [setShowIssuesModal])

    // Store original values for comparison
    const originalValues = useRef({
        legalName: 'zkMe Technology Limited',
        tradingName: 'zkMe',
        registrationNumber: 'zkMe Technology Limited', // This has review issue
        incorporationDate: '2025-09-20',
        jurisdiction: 'china',
        entityType: 'private_limited',
        businessAddress: '218, 8 Mui Fong Street, Sai Ying Pun, HK',
        industryClassification: 'J',
        businessDescription: 'zkMe is for the decentralized KYC service.',
        phoneCode: '+1',
        phoneNumber: '8479541358',
        email: 'contact@zk.me',
        website: 'https://www.zk.me',
    })

    const [formData, setFormData] = useState({ ...originalValues.current })
    const [errors, setErrors] = useState({})

    // Validation error messages (shown when showErrors is true)
    const validationErrors = showErrors ? {
        legalName: 'Please enter a name within 100 characters.',
        tradingName: 'Please enter a name within 100 characters.',
        registrationNumber: 'Please use only letters, numbers, and the symbols - / ().',
        entityType: formData.entityType === 'others' ? 'Please specify your entity type.' : '',
        businessAddress: 'Please enter an address within 200 characters.',
        industryClassification: formData.industryClassification === 'others' ? 'Please specify your industry classification.' : '',
        businessDescription: 'Please enter a company description within 500 characters.',
        phoneNumber: 'Please enter a valid phone number.',
        email: 'Please enter a valid email address.',
        website: 'Please enter a valid website URL starting with http:// or https://.',
    } : {}

    const handleChange = (field) => (e) => {
        const newValue = e.target.value
        setFormData({ ...formData, [field]: newValue })

        // Mark as modified if changed from original
        if (originalValues.current[field] !== newValue) {
            markAsModified(`step1.${field}`, originalValues.current[field], newValue)
        }

        // Validate businessAddress - max 20 characters for demo
        if (field === 'businessAddress') {
            if (newValue.length > 20) {
                setErrors({ ...errors, businessAddress: 'Please enter an address within 200 characters' })
            } else {
                setErrors({ ...errors, businessAddress: '' })
            }
        } else {
            // Clear error on change
            if (errors[field]) {
                setErrors({ ...errors, [field]: '' })
            }
        }
    }

    const handleBack = () => {
        navigate('/')
    }

    const handleContinue = () => {
        navigate('/step2')
    }

    // Get review status for fields
    const legalNameStatus = getFieldStatus('step1.legalName')
    const registrationNumberStatus = getFieldStatus('step1.registrationNumber')
    const businessAddressStatus = getFieldStatus('step1.businessAddress')

    return (
        <Modal size="large" showClose={true} showBack={true} onBack={handleBack} onClose={() => { }}>
            <div className="step-page business-info-page">
                <div className="step-header">
                    <h1 className="step-title">Session 1 - Provide Your Business Details</h1>
                </div>

                <div className="step-content">
                    <NoticeBox title="Notice">
                        Initial KYB review completed. Company registration details, ownership info, and submitted documents were
                        checked for completeness and general validity. Some fields require attention – please review the flagged items and
                        resubmit to continue the verification process.
                    </NoticeBox>

                    <div className="step-section">
                        <h2 className="section-title">Company Registration Details</h2>

                        {/* Review Summary for Company Registration */}
                        <ReviewSummary summary={reviewData.step1.companyRegistration.reviewSummary} />

                        <div className="numbered-field">
                            <div className="numbered-label">
                                1. Registered Legal Name <span className="required">*</span>
                                {legalNameStatus && <FieldStatusBadge status={legalNameStatus.status} />}
                            </div>
                            <p className="field-description">
                                Official company name as listed on your business certificate or registry. Must match the documents exactly.
                            </p>
                            <Input
                                placeholder="Please enter the full legal business name"
                                value={formData.legalName}
                                onChange={handleChange('legalName')}
                                error={validationErrors.legalName || errors.legalName}
                            />
                            {legalNameStatus && (
                                <FieldReviewReason status={legalNameStatus.status} reason={legalNameStatus.reason} />
                            )}
                        </div>

                        <div className="numbered-field">
                            <div className="numbered-label">
                                2. Public / Trading Name (Doing Business As, if applicable)
                            </div>
                            <p className="field-description">
                                Public or trading name under which the business operates.
                            </p>
                            <Input
                                placeholder="Please enter the trading or brand name"
                                value={formData.tradingName}
                                onChange={handleChange('tradingName')}
                                error={validationErrors.tradingName}
                            />
                        </div>

                        <div className="numbered-field">
                            <div className="numbered-label">
                                3. Company Registration Number <span className="required">*</span>
                                {registrationNumberStatus && <FieldStatusBadge status={registrationNumberStatus.status} />}
                            </div>
                            <p className="field-description">
                                Unique registration number issued by the local corporate registry.
                            </p>
                            <Input
                                placeholder="Please enter the official registration number"
                                value={formData.registrationNumber}
                                onChange={handleChange('registrationNumber')}
                                error={validationErrors.registrationNumber || errors.registrationNumber}
                            />
                            {registrationNumberStatus && (
                                <FieldReviewReason status={registrationNumberStatus.status} reason={registrationNumberStatus.reason} />
                            )}
                        </div>

                        <div className="numbered-field">
                            <div className="numbered-label">
                                4. Date of Incorporation <span className="required">*</span>
                            </div>
                            <p className="field-description">
                                Official date of incorporation as shown on your company's registration document.
                            </p>
                            <Input
                                type="date"
                                value={formData.incorporationDate}
                                onChange={handleChange('incorporationDate')}
                            />
                        </div>

                        <div className="numbered-field">
                            <div className="numbered-label">
                                5. Jurisdiction of Incorporation <span className="required">*</span>
                            </div>
                            <p className="field-description">
                                Country or region where the company is legally incorporated.
                            </p>
                            <Select
                                options={countryOptions}
                                value={formData.jurisdiction}
                                onChange={handleChange('jurisdiction')}
                            />
                        </div>

                        <div className="numbered-field">
                            <div className="numbered-label">
                                6. Entity Type <span className="required">*</span>
                            </div>
                            <p className="field-description">
                                Legal structure of the entity.
                            </p>
                            <Select
                                options={entityTypeOptions}
                                value={formData.entityType}
                                onChange={handleChange('entityType')}
                                error={validationErrors.entityType}
                            />
                        </div>
                    </div>

                    <div className="step-section">
                        <h2 className="section-title">Business Profile</h2>

                        {/* Review Summary for Business Profile */}
                        <ReviewSummary summary={reviewData.step1.businessProfile.reviewSummary} />

                        <div className="numbered-field">
                            <div className="numbered-label">
                                7. Registered Business Address <span className="required">*</span>
                                {businessAddressStatus && <FieldStatusBadge status={businessAddressStatus.status} />}
                            </div>
                            <p className="field-description">
                                Official registered address. Include street, city, state/province, and postal code.
                            </p>
                            <Input
                                placeholder="Please enter the registered office address"
                                value={formData.businessAddress}
                                onChange={handleChange('businessAddress')}
                                error={validationErrors.businessAddress || errors.businessAddress}
                            />
                            {businessAddressStatus && (
                                <FieldReviewReason status={businessAddressStatus.status} reason={businessAddressStatus.reason} />
                            )}
                        </div>

                        <div className="numbered-field">
                            <div className="numbered-label">
                                8. Industry Classification <span className="required">*</span>
                            </div>
                            <p className="field-description">
                                Primary industry classification of the business for compliance review.
                            </p>
                            <Select
                                options={industryOptions}
                                value={formData.industryClassification}
                                onChange={handleChange('industryClassification')}
                                error={validationErrors.industryClassification}
                            />
                        </div>

                        <div className="numbered-field">
                            <div className="numbered-label">
                                9. Business Description
                            </div>
                            <p className="field-description">
                                Description of the company's principal business activities and intended use of the service.
                            </p>
                            <Input
                                textarea
                                rows={3}
                                placeholder="Please enter a description within 500 characters"
                                value={formData.businessDescription}
                                onChange={handleChange('businessDescription')}
                                error={validationErrors.businessDescription}
                            />
                        </div>

                        <div className="numbered-field">
                            <div className="numbered-label">10. Contact Information</div>

                            <div className="contact-grid">
                                <span className="contact-label">Contact Phone Number</span>
                                <div className="phone-input-group">
                                    <Input
                                        className="phone-country-code"
                                        placeholder="+1"
                                        value={formData.phoneCode}
                                        onChange={handleChange('phoneCode')}
                                    />
                                    <Input
                                        className="phone-number"
                                        placeholder="8478541689"
                                        value={formData.phoneNumber}
                                        onChange={handleChange('phoneNumber')}
                                        error={validationErrors.phoneNumber}
                                    />
                                </div>

                                <span className="contact-label">Contact Email Address</span>
                                <Input
                                    type="email"
                                    placeholder="contact@zk.me"
                                    value={formData.email}
                                    onChange={handleChange('email')}
                                    error={validationErrors.email}
                                />

                                <span className="contact-label">Company Website (URL)</span>
                                <Input
                                    placeholder="https://www.zk.me"
                                    value={formData.website}
                                    onChange={handleChange('website')}
                                    error={validationErrors.website}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="step-footer">
                    <Button block onClick={handleContinue}>Continue</Button>
                    <Footer />
                </div>
            </div>
        </Modal>
    )
}

export default BusinessInfoPage
