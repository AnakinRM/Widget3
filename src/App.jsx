import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

// Login Pages
import WelcomePage from './pages/Login/WelcomePage'
import EmailLoginPage from './pages/Login/EmailLoginPage'
import EmailVerifyPage from './pages/Login/EmailVerifyPage'
import AccountLinkedPage from './pages/Login/AccountLinkedPage'

// Step Pages
import BusinessInfoPage from './pages/Step1/BusinessInfoPage'
import UBODetailsPage from './pages/Step2/UBODetailsPage'
import IdentityVerificationPage from './pages/Step3/IdentityVerificationPage'
import DocumentUploadPage from './pages/Step4/DocumentUploadPage'

// Completion
import SuccessPage from './pages/Completion/SuccessPage'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Login Flow */}
                <Route path="/" element={<WelcomePage />} />
                <Route path="/login" element={<EmailLoginPage />} />
                <Route path="/verify-email" element={<EmailVerifyPage />} />
                <Route path="/account-linked" element={<AccountLinkedPage />} />

                {/* KYB Steps */}
                <Route path="/step1" element={<BusinessInfoPage />} />
                <Route path="/step2" element={<UBODetailsPage />} />
                <Route path="/step3" element={<IdentityVerificationPage />} />
                <Route path="/step4" element={<DocumentUploadPage />} />

                {/* Completion */}
                <Route path="/success" element={<SuccessPage />} />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
