import { createContext, useContext, useState } from 'react'
import { reviewData, getAllIssues, getPendingCount } from '../data/reviewData'
import IssuesModal from '../components/IssuesModal'

const ReviewContext = createContext()

export function ReviewProvider({ children }) {
    const [modifiedFields, setModifiedFields] = useState({})
    const [deletedUbos, setDeletedUbos] = useState([])
    const [showIssuesModal, setShowIssuesModal] = useState(false) // Don't show on initial load, will be triggered on Step 1
    const [showErrors, setShowErrors] = useState(false) // Debug mode: show all validation errors

    // Get all issues with current modification status
    const issues = getAllIssues(modifiedFields, deletedUbos)
    const pendingCount = getPendingCount(modifiedFields, deletedUbos)

    // Mark a field as modified
    const markAsModified = (fieldKey) => {
        setModifiedFields(prev => ({ ...prev, [fieldKey]: true }))
    }

    // Mark a UBO as deleted (removes from issues)
    const markUboDeleted = (index) => {
        setDeletedUbos(prev => [...prev, index])
    }

    // Get field review status (for Step 2 UBO fields)
    const getUboFieldStatus = (uboIndex, field) => {
        if (deletedUbos.includes(uboIndex)) return null
        const ubo = reviewData.step2.ubo[uboIndex]
        if (!ubo || !ubo[field]) return null
        const fieldKey = `step2.ubo.${uboIndex}.${field}`
        if (modifiedFields[fieldKey]) return { status: 'modified', reason: ubo[field].reason }
        return { status: ubo[field].status, reason: ubo[field].reason }
    }

    // Get field review status
    const getFieldStatus = (fieldKey) => {
        const parts = fieldKey.split('.')

        // Step 1 fields
        if (parts[0] === 'step1') {
            if (['legalName', 'tradingName', 'registrationNumber', 'incorporationDate', 'jurisdiction', 'entityType'].includes(parts[1])) {
                const data = reviewData.step1.companyRegistration[parts[1]]
                if (!data) return null
                if (modifiedFields[fieldKey]) return { status: 'modified', reason: data.reason }
                return { status: data.status, reason: data.reason }
            }
            if (['businessAddress', 'industryClassification', 'businessDescription', 'phoneNumber', 'email', 'website'].includes(parts[1])) {
                const data = reviewData.step1.businessProfile[parts[1]]
                if (!data) return null
                if (modifiedFields[fieldKey]) return { status: 'modified', reason: data.reason }
                return { status: data.status, reason: data.reason }
            }
        }

        // Step 2 UBO fields
        if (parts[0] === 'step2' && parts[1] === 'ubo') {
            const index = parseInt(parts[2])
            const field = parts[3]
            if (deletedUbos.includes(index)) return null
            const ubo = reviewData.step2.ubo[index]
            if (!ubo || !ubo[field]) return null
            if (modifiedFields[fieldKey]) return { status: 'modified', reason: ubo[field].reason }
            return { status: ubo[field].status, reason: ubo[field].reason }
        }

        // Step 4 document fields
        if (parts[0] === 'step4') {
            const data = reviewData.step4.documents[parts[1]]
            if (!data) return null
            if (modifiedFields[fieldKey]) return { status: 'modified', reason: data.reason }
            return { status: data.status, reason: data.reason }
        }

        return null
    }

    const value = {
        reviewData,
        modifiedFields,
        markAsModified,
        markUboDeleted,
        deletedUbos,
        getFieldStatus,
        getUboFieldStatus,
        issues,
        pendingCount,
        showIssuesModal,
        setShowIssuesModal,
        showErrors,
        setShowErrors,
    }

    return (
        <ReviewContext.Provider value={value}>
            {children}
            <IssuesModal
                isOpen={showIssuesModal}
                issues={issues}
                onClose={() => setShowIssuesModal(false)}
            />
        </ReviewContext.Provider>
    )
}

export function useReview() {
    const context = useContext(ReviewContext)
    if (!context) {
        throw new Error('useReview must be used within a ReviewProvider')
    }
    return context
}
