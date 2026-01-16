import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Modal from '../../components/Modal'
import Button from '../../components/Button'
import Input from '../../components/Input'
import Select from '../../components/Select'
import NoticeBox from '../../components/NoticeBox'
import Footer from '../../components/Footer'
import ReviewSummary from '../../components/ReviewSummary'
import { FieldStatusBadge, FieldReviewReason } from '../../components/FieldStatus'
import { PendingCounter } from '../../components/IssuesModal'
import { useReview } from '../../context/ReviewContext'
import '../shared/StepPage.css'
import './UBODetailsPage.css'

const citizenshipOptions = [
    { value: 'turkey', label: 'Turkey' },
    { value: 'usa', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'china', label: 'China' },
]

const positionOptions = [
    { value: 'director', label: 'Director' },
    { value: 'chairman', label: 'Board Chair / Chairman' },
    { value: 'ceo', label: 'Chief Executive Officer (CEO)' },
    { value: 'cfo', label: 'Chief Financial Officer (CFO)' },
    { value: 'secretary', label: 'Company Secretary' },
    { value: 'beneficial_owner', label: 'Beneficial Owner' },
    { value: 'others', label: 'Others' },
]

function IndividualCard({ individual, index, onUpdate, onDelete, showDelete = true, showOwnership = true, reviewStatus = {}, showErrors = false }) {
    // Validation error messages (shown when showErrors is true)
    const validationErrors = showErrors ? {
        firstName: 'Please keep under 50 characters.',
        lastName: 'Please keep under 50 characters.',
        middleName: 'Please keep under 50 characters.',
        dateOfBirth: 'The individual must be 18 or older.',
        citizenship: 'Please select a nationality.',
        directOwnership: 'Direct and indirect ownership must add up to at least 10%.',
    } : {}
    return (
        <div className="individual-card">
            <div className="individual-header">
                <span className="individual-title">Individual {index + 1}</span>
                {showDelete && (
                    <button className="individual-delete" onClick={onDelete}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                    </button>
                )}
            </div>

            <div className="name-fields-row">
                <div className="field-with-status">
                    <div className="field-label-row">
                        <span>First Name <span className="required">*</span></span>
                        {reviewStatus.firstName && <FieldStatusBadge status={reviewStatus.firstName.status} />}
                    </div>
                    <Input
                        placeholder="First Name"
                        value={individual.firstName}
                        onChange={(e) => onUpdate('firstName', e.target.value)}
                        error={validationErrors.firstName}
                    />
                    {reviewStatus.firstName && (
                        <FieldReviewReason status={reviewStatus.firstName.status} reason={reviewStatus.firstName.reason} />
                    )}
                </div>
                <Input
                    label="Last Name"
                    required
                    placeholder="Last Name"
                    value={individual.lastName}
                    onChange={(e) => onUpdate('lastName', e.target.value)}
                    error={validationErrors.lastName}
                />
                <Input
                    label="Middle Name"
                    placeholder="Middle Name"
                    value={individual.middleName}
                    onChange={(e) => onUpdate('middleName', e.target.value)}
                    error={validationErrors.middleName}
                />
            </div>

            <div className="two-column-row">
                <Input
                    label="Date of Birth"
                    required
                    type="date"
                    placeholder="Select Date"
                    value={individual.dateOfBirth}
                    onChange={(e) => onUpdate('dateOfBirth', e.target.value)}
                    error={validationErrors.dateOfBirth}
                />
                <div className="field-with-status">
                    <div className="field-label-row">
                        <span>Citizenship <span className="required">*</span></span>
                        {reviewStatus.citizenship && <FieldStatusBadge status={reviewStatus.citizenship.status} />}
                    </div>
                    <Select
                        options={citizenshipOptions}
                        value={individual.citizenship}
                        onChange={(e) => onUpdate('citizenship', e.target.value)}
                    />
                    {reviewStatus.citizenship && (
                        <FieldReviewReason status={reviewStatus.citizenship.status} reason={reviewStatus.citizenship.reason} />
                    )}
                </div>
            </div>

            <div className="two-column-row">
                <Select
                    label="Position"
                    required
                    options={positionOptions}
                    value={individual.position}
                    onChange={(e) => onUpdate('position', e.target.value)}
                />
                <div className="type-of-control">
                    <div className="type-of-control-label">Type of Control <span style={{ color: 'var(--color-error)' }}>*</span></div>
                    <div className="type-of-control-options">
                        <label className="control-option">
                            <div className={`control-radio ${individual.controlType === 'ownership' ? 'checked' : ''}`}></div>
                            <span>Ownership</span>
                        </label>
                        <label className="control-option">
                            <div className={`control-radio ${individual.controlType === 'voting' ? 'checked' : ''}`}></div>
                            <span>Voting</span>
                        </label>
                        <label className="control-option">
                            <div className={`control-radio ${individual.controlType === 'management' ? 'checked' : ''}`}></div>
                            <span>Management</span>
                        </label>
                    </div>
                </div>
            </div>

            {showOwnership && (
                <div className="ownership-breakdown">
                    <div className="ownership-header">
                        <span className="ownership-title">Ownership Breakdown</span>
                        <span className="ownership-total">Ultimate Ownership: {individual.directOwnership || '--'}%</span>
                    </div>

                    {/* Direct Ownership */}
                    <div className="ownership-section">
                        <div className="ownership-section-title-row">
                            <span className="ownership-section-title">Direct Ownership</span>
                            {reviewStatus.directOwnership && <FieldStatusBadge status={reviewStatus.directOwnership.status} />}
                        </div>
                        <div className="ownership-input-row">
                            <input
                                type="text"
                                className="ownership-input"
                                placeholder="--"
                                value={individual.directOwnership || ''}
                                onChange={(e) => onUpdate('directOwnership', e.target.value)}
                            />
                            <span className="ownership-percent-suffix">%</span>
                        </div>
                        {reviewStatus.directOwnership && (
                            <FieldReviewReason status={reviewStatus.directOwnership.status} reason={reviewStatus.directOwnership.reason} />
                        )}
                    </div>

                    {/* Indirect Ownership */}
                    <div className="indirect-ownership">
                        <div className="indirect-ownership-header">
                            <div>
                                <div className="indirect-ownership-title">Indirect Ownership</div>
                                <div className="indirect-ownership-description">
                                    If the individual holds ownership through other entities, click Add Intermediary Path to provide details.
                                </div>
                            </div>
                            <button className="add-button secondary">Add Intermediary Path</button>
                        </div>

                        {/* Intermediary Path Form (示例展示) */}
                        <div className="intermediary-path">
                            <div className="intermediary-path-header">
                                <span className="intermediary-path-title">Intermediary Entity Name</span>
                                <button className="intermediary-path-delete">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="18" y1="6" x2="6" y2="18"></line>
                                        <line x1="6" y1="6" x2="18" y2="18"></line>
                                    </svg>
                                </button>
                            </div>
                            <div className="intermediary-field">
                                <input
                                    type="text"
                                    className="intermediary-input"
                                    placeholder="Please enter Intermediary Entity Name"
                                />
                            </div>

                            <div className="intermediary-field">
                                <div className="intermediary-field-title">Individual's % in Intermediary</div>
                                <div className="intermediary-field-desc">Percentage the person holds in this intermediary.</div>
                                <div className="ownership-input-row">
                                    <input
                                        type="text"
                                        className="ownership-input"
                                        placeholder="--"
                                    />
                                    <span className="ownership-percent-suffix">%</span>
                                </div>
                            </div>

                            <div className="intermediary-field">
                                <div className="intermediary-field-title">Intermediary's % in Company</div>
                                <div className="intermediary-field-desc">Percentage this intermediary holds in the applicant company.</div>
                                <div className="ownership-input-row">
                                    <input
                                        type="text"
                                        className="ownership-input"
                                        placeholder="--"
                                    />
                                    <span className="ownership-percent-suffix">%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

function UBODetailsPage() {
    const navigate = useNavigate()
    const { reviewData, markAsModified, markUboDeleted, getUboFieldStatus, showErrors } = useReview()
    const [individuals, setIndividuals] = useState([
        {
            firstName: '',
            lastName: '',
            middleName: '',
            dateOfBirth: '',
            citizenship: '',
            position: '',
            controlType: 'ownership',
            directOwnership: 0,
        }
    ])

    const [seniorManagement, setSeniorManagement] = useState([])

    const handleBack = () => {
        navigate('/step1')
    }

    const handleContinue = () => {
        navigate('/step3')
    }

    const addIndividual = () => {
        setIndividuals([...individuals, {
            firstName: '',
            lastName: '',
            middleName: '',
            dateOfBirth: '',
            citizenship: '',
            position: '',
            controlType: 'ownership',
            directOwnership: 0,
        }])
    }

    const updateIndividual = (index, field, value) => {
        const updated = [...individuals]
        updated[index][field] = value
        setIndividuals(updated)
        // Mark field as modified for review tracking
        if (['firstName', 'citizenship', 'directOwnership'].includes(field)) {
            markAsModified(`step2.ubo.${index}.${field}`)
        }
    }

    const deleteIndividual = (index) => {
        setIndividuals(individuals.filter((_, i) => i !== index))
        // Mark UBO as deleted to remove from issues
        markUboDeleted(index)
    }

    const addSeniorManagement = () => {
        setSeniorManagement([...seniorManagement, {
            firstName: '',
            lastName: '',
            middleName: '',
            dateOfBirth: '',
            citizenship: '',
            position: '',
            controlType: 'ownership',
            directOwnership: 0,
        }])
    }

    return (
        <Modal size="large" showClose={true} showBack={true} onBack={handleBack} onClose={() => { }}>
            <div className="step-page ubo-page">
                <div className="step-header">
                    <h1 className="step-title">Session 2 - Ultimate Beneficial Owner (UBO) Details</h1>
                </div>

                <div className="step-content">
                    <NoticeBox title="Notice">
                        This section gathers identity, role, and ownership information for each individual to determine Ultimate Beneficial
                        Owner (UBO) status. The UBO threshold is set at 10% ultimate ownership, including both direct and indirect
                        holdings. If no senior management individual meets this threshold, the individual should be recorded as a Senior
                        Management Official (SMO). The data supports sanctions checks, Politically Exposed Person (PEP) screening, and
                        ownership calculations.
                    </NoticeBox>

                    <div className="step-section">
                        <h2 className="section-title">1. Company Ownership Structure*</h2>

                        {/* Review Summary for UBO */}
                        <ReviewSummary summary={reviewData.step2.uboReviewSummary} />

                        <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>
                            Add each individual's direct and indirect holdings, including through intermediary entities, to determine UBO status
                            under the 10% ownership threshold.
                        </p>

                        {individuals.map((individual, index) => {
                            // Build dynamic review status that reflects modifications
                            const dynamicReviewStatus = {
                                firstName: getUboFieldStatus(index, 'firstName'),
                                citizenship: getUboFieldStatus(index, 'citizenship'),
                                directOwnership: getUboFieldStatus(index, 'directOwnership'),
                            }
                            return (
                                <IndividualCard
                                    key={index}
                                    individual={individual}
                                    index={index}
                                    onUpdate={(field, value) => updateIndividual(index, field, value)}
                                    onDelete={() => deleteIndividual(index)}
                                    showDelete={individuals.length > 1}
                                    reviewStatus={dynamicReviewStatus}
                                    showErrors={showErrors}
                                />
                            )
                        })}

                        <button className="add-button" onClick={addIndividual}>
                            Add Individual
                        </button>
                    </div>

                    <div className="section-separator"></div>

                    <div className="step-section">
                        <h2 className="section-title">2. Senior Management Official</h2>

                        {/* Review Summary for SMO */}
                        <ReviewSummary summary={reviewData.step2.smoReviewSummary} />

                        <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>
                            Add key executives (e.g., CEO, COO, CFO) when no individual holds at least 10% ultimate ownership.
                            Include individuals with day-to-day management control or signing authority.
                        </p>

                        {seniorManagement.map((individual, index) => (
                            <IndividualCard
                                key={index}
                                individual={individual}
                                index={index}
                                showOwnership={false}
                                onUpdate={(field, value) => {
                                    const updated = [...seniorManagement]
                                    updated[index][field] = value
                                    setSeniorManagement(updated)
                                }}
                                onDelete={() => {
                                    setSeniorManagement(seniorManagement.filter((_, i) => i !== index))
                                }}
                                showErrors={showErrors}
                            />
                        ))}

                        <button className="add-button" onClick={addSeniorManagement}>
                            Add Individual
                        </button>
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

export default UBODetailsPage
