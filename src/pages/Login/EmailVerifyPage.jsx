import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import Modal from '../../components/Modal'
import Footer from '../../components/Footer'
import './EmailVerifyPage.css'

function EmailVerifyPage() {
    const navigate = useNavigate()
    const [code, setCode] = useState(['', '', '', '', '', ''])
    const [countdown, setCountdown] = useState(60)
    const [error, setError] = useState('')
    const [isVerifying, setIsVerifying] = useState(false)
    const inputRefs = useRef([])

    // Auto-navigate when all 6 digits are filled
    useEffect(() => {
        const allFilled = code.every(digit => digit !== '')
        if (allFilled && !isVerifying) {
            setIsVerifying(true)
            setError('')
            // Simulate verification
            setTimeout(() => {
                // For demo, always succeed
                navigate('/step1')
            }, 500)
        }
    }, [code, navigate, isVerifying])

    // Countdown timer
    useEffect(() => {
        if (countdown <= 0) return

        const timer = setInterval(() => {
            setCountdown((prev) => (prev > 0 ? prev - 1 : 0))
        }, 1000)
        return () => clearInterval(timer)
    }, [countdown])

    const handleBack = () => {
        navigate('/login')
    }

    const handleResendCode = () => {
        // Reset countdown and clear code
        setCountdown(60)
        setCode(['', '', '', '', '', ''])
        setError('')
        setIsVerifying(false)
        // Focus first input
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus()
        }
    }

    const handleCodeChange = (index, value) => {
        // Only allow digits
        if (value && !/^\d$/.test(value)) return

        const newCode = [...code]
        newCode[index] = value
        setCode(newCode)
        setError('')

        // Auto-focus next input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus()
        }
    }

    const handleKeyDown = (index, e) => {
        // Handle backspace to go to previous input
        if (e.key === 'Backspace' && !code[index] && index > 0) {
            inputRefs.current[index - 1]?.focus()
        }
    }

    const handlePaste = (e) => {
        e.preventDefault()
        const pastedData = e.clipboardData.getData('text').slice(0, 6)
        if (/^\d+$/.test(pastedData)) {
            const newCode = [...code]
            for (let i = 0; i < pastedData.length && i < 6; i++) {
                newCode[i] = pastedData[i]
            }
            setCode(newCode)
        }
    }

    return (
        <Modal showClose={true} showBack={true} onBack={handleBack} onClose={() => { }}>
            <Modal.Content>
                <div className="email-verify-page">
                    <h1 className="email-verify-title">Check Your Email</h1>

                    <div className="email-verify-icon">
                        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="10" y="25" width="80" height="55" rx="6" fill="#0D9488" />
                            <path d="M10 35L50 60L90 35" stroke="white" strokeWidth="3" fill="none" />
                            <rect x="35" y="15" width="30" height="40" rx="3" fill="white" />
                            <rect x="40" y="22" width="20" height="3" rx="1.5" fill="#0D9488" />
                            <rect x="40" y="28" width="15" height="2" rx="1" fill="#E5E7EB" />
                            <rect x="40" y="33" width="18" height="2" rx="1" fill="#E5E7EB" />
                            <rect x="40" y="38" width="12" height="2" rx="1" fill="#E5E7EB" />
                            <circle cx="75" cy="25" r="12" fill="#22C55E" />
                            <path d="M70 25L73 28L80 21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>

                    <div className="email-address">demoEmail@gmail.com</div>

                    <p className="email-verify-hint">Check your email for the verification code.</p>

                    <div className="verification-code-container">
                        {code.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => (inputRefs.current[index] = el)}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                data-index={index}
                                className={`verification-code-input ${digit ? 'filled' : ''} ${error ? 'error' : ''}`}
                                value={digit}
                                onChange={(e) => handleCodeChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                onPaste={handlePaste}
                                disabled={isVerifying}
                            />
                        ))}
                    </div>

                    {error && <p className="verify-error">{error}</p>}

                    <div className="resend-section">
                        {countdown > 0 ? (
                            <p className="resend-timer">
                                You can resend in <strong>{countdown} seconds</strong>.
                            </p>
                        ) : (
                            <button className="resend-button" onClick={handleResendCode}>
                                Resend code
                            </button>
                        )}
                    </div>
                </div>
            </Modal.Content>

            <Modal.Footer>
                <Footer />
            </Modal.Footer>
        </Modal>
    )
}

export default EmailVerifyPage
