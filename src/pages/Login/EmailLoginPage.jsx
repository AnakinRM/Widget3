import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Modal from '../../components/Modal'
import Button from '../../components/Button'
import Input from '../../components/Input'
import Footer from '../../components/Footer'
import './EmailLoginPage.css'

function EmailLoginPage() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [emailError, setEmailError] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    // Email validation regex
    const validateEmail = (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return regex.test(email)
    }

    // Handle blur validation
    const handleEmailBlur = () => {
        if (email && !validateEmail(email)) {
            setEmailError('Please enter a valid email address.')
        } else {
            setEmailError('')
        }
    }

    const handleContinue = () => {
        // Validate before submitting
        if (!email) return

        if (!validateEmail(email)) {
            setEmailError('Please enter a valid email address.')
            return
        }

        setIsLoading(true)
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false)
            navigate('/verify-email')
        }, 500)
    }

    return (
        <Modal showClose={true} onClose={() => { }}>
            <Modal.Content>
                <div className="email-login-page">
                    <h1 className="email-login-title">Business Verification Login</h1>

                    <div className="email-login-icon">
                        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="100" height="100" rx="20" fill="#0D9488" />
                            <rect x="25" y="20" width="50" height="60" rx="4" fill="white" />
                            <rect x="32" y="30" width="25" height="4" rx="2" fill="#0D9488" />
                            <rect x="32" y="40" width="36" height="3" rx="1.5" fill="#E5E7EB" />
                            <rect x="32" y="48" width="36" height="3" rx="1.5" fill="#E5E7EB" />
                            <rect x="32" y="56" width="25" height="3" rx="1.5" fill="#E5E7EB" />
                            <rect x="32" y="64" width="30" height="3" rx="1.5" fill="#E5E7EB" />
                            <circle cx="68" cy="68" r="16" fill="#0D9488" stroke="white" strokeWidth="4" />
                            <path d="M61 68L65 72L75 62" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>

                    <div className="email-login-form">
                        <Input
                            label="Email"
                            type="email"
                            placeholder="Please enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onBlur={handleEmailBlur}
                            error={emailError}
                        />
                    </div>
                </div>
            </Modal.Content>

            <Modal.Footer>
                <Button
                    block
                    onClick={handleContinue}
                    disabled={!email || isLoading}
                >
                    {isLoading ? 'Loading...' : 'Continue'}
                </Button>
                <Footer />
            </Modal.Footer>
        </Modal>
    )
}

export default EmailLoginPage
