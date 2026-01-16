import { useNavigate, useLocation } from 'react-router-dom'
import { useReview } from '../../context/ReviewContext'
import './DevNavigator.css'

const DevNavigator = () => {
    const navigate = useNavigate()
    const location = useLocation()

    const steps = [
        { path: '/step1', label: '1' },
        { path: '/step2', label: '2' },
        { path: '/step3', label: '3' },
        { path: '/step4', label: '4' },
    ]

    const getCurrentStep = () => {
        const current = steps.findIndex(s => s.path === location.pathname)
        return current >= 0 ? current : -1
    }

    const currentStep = getCurrentStep()

    const goToStep = (index) => {
        navigate(steps[index].path)
    }

    const goToLogin = () => {
        navigate('/')
    }

    // Get showErrors state from context (may not exist on login pages)
    let showErrors = false
    let setShowErrors = () => { }
    try {
        const reviewContext = useReview()
        showErrors = reviewContext.showErrors
        setShowErrors = reviewContext.setShowErrors
    } catch (e) {
        // Context not available on login pages
    }

    return (
        <div className="dev-navigator">
            {/* Debug Mode Toggle */}
            <button
                className={`dev-nav-btn debug-btn ${showErrors ? 'active' : ''}`}
                onClick={() => setShowErrors(!showErrors)}
                title="Toggle Validation Errors"
            >
                🐛 {showErrors ? 'Hide Errors' : 'Show Errors'}
            </button>

            <button
                className="dev-nav-btn login-btn"
                onClick={goToLogin}
                title="Go to Login"
            >
                🏠 Login
            </button>

            <div className="step-navigator">
                <span className="nav-label">Session:</span>
                {steps.map((step, index) => (
                    <button
                        key={step.path}
                        className={`step-btn ${currentStep === index ? 'active' : ''}`}
                        onClick={() => goToStep(index)}
                        title={`Go to Step ${step.label}`}
                    >
                        {step.label}
                    </button>
                ))}
            </div>

            <div className="nav-arrows">
                <button
                    className="arrow-btn"
                    onClick={() => goToStep(Math.max(0, currentStep - 1))}
                    disabled={currentStep <= 0}
                    title="Previous Step"
                >
                    ←
                </button>
                <button
                    className="arrow-btn"
                    onClick={() => goToStep(Math.min(steps.length - 1, currentStep + 1))}
                    disabled={currentStep >= steps.length - 1 || currentStep < 0}
                    title="Next Step"
                >
                    →
                </button>
            </div>

            <div className="status-buttons">
                <button
                    className="dev-nav-btn passed-btn"
                    onClick={() => navigate('/verification-passed')}
                    title="Verification Passed Page"
                >
                    ✓ Passed
                </button>
                <button
                    className="dev-nav-btn failed-btn"
                    onClick={() => navigate('/verification-failed')}
                    title="Verification Failed Page"
                >
                    ✗ Failed
                </button>
            </div>
        </div>
    )
}

export default DevNavigator
