import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Modal from '../../components/Modal'
import Button from '../../components/Button'
import Input from '../../components/Input'
import Select from '../../components/Select'
import NoticeBox from '../../components/NoticeBox'
import Footer from '../../components/Footer'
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
    { value: 'B', label: 'Mining and quarrying' },
    { value: 'C', label: 'Manufacturing' },
    { value: 'D', label: 'Electricity, gas, steam and air conditioning supply' },
    { value: 'E', label: 'Water supply; sewerage, waste management' },
    { value: 'F', label: 'Construction' },
    { value: 'G', label: 'Wholesale and retail trade' },
    { value: 'H', label: 'Transportation and storage' },
    { value: 'I', label: 'Accommodation and food service activities' },
    { value: 'J', label: 'Information and communication' },
    { value: 'K', label: 'Financial and insurance activities' },
    { value: 'L', label: 'Real estate activities' },
    { value: 'M', label: 'Professional, scientific and technical activities' },
    { value: 'N', label: 'Administrative and support service activities' },
    { value: 'others', label: 'Others' },
]

// Validation rules
const validateField = (field, value) => {
    switch (field) {
        case 'legalName':
            if (!value) return 'This field is required.'
            if (value.length > 160) return 'Please enter a name within 160 characters.'
            return ''
        case 'tradingName':
            if (value && value.length > 100) return 'Please enter a name within 100 characters.'
            return ''
        case 'registrationNumber':
            if (!value) return 'This field is required.'
            if (!/^[a-zA-Z0-9\-_.\/ ()]+$/.test(value)) return 'Please use only letters, numbers, and the symbols -, /, ().'
            return ''
        case 'businessAddress':
            if (!value) return 'This field is required.'
            if (value.length > 200) return 'Please enter an address within 200 characters.'
            return ''
        case 'businessDescription':
            if (value && value.length > 500) return 'Please enter a description within 500 characters.'
            return ''
        case 'email':
            if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address.'
            return ''
        case 'website':
            if (value && !/^https?:\/\//.test(value)) return 'Please enter a valid website URL starting with http:// or https://.'
            return ''
        case 'entityTypeOther':
            if (!value) return 'Please specify the entity type.'
            if (value.length > 50) return 'Please keep under 50 characters.'
            return ''
        case 'industryOther':
            if (!value) return 'Please specify the industry classification.'
            if (value.length > 50) return 'Please keep under 50 characters.'
            return ''
        default:
            return ''
    }
}

function BusinessInfoPage() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        legalName: 'zkMe Technology Limited',
        tradingName: 'zkMe',
        registrationNumber: 'HK0Sgk105',
        incorporationDate: '2025-09-20',
        jurisdiction: 'china',
        entityType: 'private_limited',
        entityTypeOther: '',
        industryClassification: 'J',
        industryOther: '',
        businessAddress: '218, 8 Mui Fong Street, Sai Ying Pun, HK',
        businessDescription: 'zkMe is for the decentralized KYC service.',
        phoneCode: '+1',
        phoneNumber: '8479541358',
        email: 'contact@zk.me',
        website: 'https://www.zk.me',
    })

    const [errors, setErrors] = useState({})

    const handleChange = (field) => (e) => {
        setFormData({ ...formData, [field]: e.target.value })
        // Clear error on change
        if (errors[field]) {
            setErrors({ ...errors, [field]: '' })
        }
    }

    const handleBlur = (field) => () => {
        const error = validateField(field, formData[field])
        setErrors({ ...errors, [field]: error })
    }

    const handleContinue = () => {
        // Validate all required fields
        const newErrors = {}
        const requiredFields = ['legalName', 'registrationNumber', 'businessAddress']

        requiredFields.forEach(field => {
            const error = validateField(field, formData[field])
            if (error) newErrors[field] = error
        })

        // Validate Others fields if selected
        if (formData.entityType === 'others') {
            const error = validateField('entityTypeOther', formData.entityTypeOther)
            if (error) newErrors.entityTypeOther = error
        }
        if (formData.industryClassification === 'others') {
            const error = validateField('industryOther', formData.industryOther)
            if (error) newErrors.industryOther = error
        }

        // Optional field validations
        ;['tradingName', 'businessDescription', 'email', 'website'].forEach(field => {
            const error = validateField(field, formData[field])
            if (error) newErrors[field] = error
        })

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }

        navigate('/step2')
    }

    return (
        <Modal size="large" showClose={true} onClose={() => { }}>
            <div className="step-page business-info-page">
                <div className="step-header">
                    <h1 className="step-title">Session 1 - Enter Your Business Information</h1>
                </div>

                <div className="step-content">
                    <NoticeBox title="Notice">
                        We collect your business's core registration information to verify the legal entity, its jurisdiction of incorporation, and
                        the public trading identity as part of KYB. Data is used solely for due diligence and ongoing compliance monitoring.
                        No personal data or raw documents are shared with third parties.
                    </NoticeBox>

                    <div className="step-section">
                        <h2 className="section-title">Company Registration Details</h2>

                        <div className="numbered-field">
                            <div className="numbered-label">
                                1. Registered Legal Name <span className="required">*</span>
                            </div>
                            <p className="field-description">
                                Official company name as listed on your business certificate or registry. Must match the documents exactly.
                            </p>
                            <Input
                                placeholder="Please enter the full legal business name"
                                value={formData.legalName}
                                onChange={handleChange('legalName')}
                                onBlur={handleBlur('legalName')}
                                error={errors.legalName}
                            />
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
                                onBlur={handleBlur('tradingName')}
                                error={errors.tradingName}
                            />
                        </div>

                        <div className="numbered-field">
                            <div className="numbered-label">
                                3. Company Registration Number <span className="required">*</span>
                            </div>
                            <p className="field-description">
                                Unique registration number issued by the local corporate registry.
                            </p>
                            <Input
                                placeholder="Please enter the official registration number"
                                value={formData.registrationNumber}
                                onChange={handleChange('registrationNumber')}
                                onBlur={handleBlur('registrationNumber')}
                                error={errors.registrationNumber}
                            />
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
                                placeholder="Please select the incorporation date"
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
                            />
                            {formData.entityType === 'others' && (
                                <div className="others-input">
                                    <Input
                                        placeholder="Please specify the entity type"
                                        value={formData.entityTypeOther}
                                        onChange={handleChange('entityTypeOther')}
                                        onBlur={handleBlur('entityTypeOther')}
                                        error={errors.entityTypeOther}
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="step-section">
                        <h2 className="section-title">Business Profile</h2>

                        <div className="numbered-field">
                            <div className="numbered-label">
                                7. Registered Business Address <span className="required">*</span>
                            </div>
                            <p className="field-description">
                                Official registered address as listed in your company's registration document. Include the full postal address.
                            </p>
                            <Input
                                placeholder="Please enter the registered office address"
                                value={formData.businessAddress}
                                onChange={handleChange('businessAddress')}
                                onBlur={handleBlur('businessAddress')}
                                error={errors.businessAddress}
                            />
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
                            />
                            {formData.industryClassification === 'others' && (
                                <div className="others-input">
                                    <Input
                                        placeholder="Please specify the industry classification"
                                        value={formData.industryOther}
                                        onChange={handleChange('industryOther')}
                                        onBlur={handleBlur('industryOther')}
                                        error={errors.industryOther}
                                    />
                                </div>
                            )}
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
                                onBlur={handleBlur('businessDescription')}
                                error={errors.businessDescription}
                            />
                        </div>
                    </div>

                    <div className="step-section">
                        <h2 className="section-title">10. Contact Information</h2>

                        <div className="contact-grid">
                            <span className="contact-label">Phone Number</span>
                            <div className="phone-input-group">
                                <Input
                                    className="phone-country-code"
                                    placeholder="+1"
                                    value={formData.phoneCode}
                                    onChange={handleChange('phoneCode')}
                                />
                                <Input
                                    className="phone-number"
                                    placeholder="Please enter a valid contact phone number"
                                    value={formData.phoneNumber}
                                    onChange={handleChange('phoneNumber')}
                                />
                            </div>

                            <span className="contact-label">Email Address</span>
                            <Input
                                type="email"
                                placeholder="Please enter a business email address"
                                value={formData.email}
                                onChange={handleChange('email')}
                                onBlur={handleBlur('email')}
                                error={errors.email}
                            />

                            <span className="contact-label">Official Website</span>
                            <Input
                                placeholder="https://www.example.com"
                                value={formData.website}
                                onChange={handleChange('website')}
                                onBlur={handleBlur('website')}
                                error={errors.website}
                            />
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
