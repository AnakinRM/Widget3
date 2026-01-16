// Mock review data from backend management system
// Status: 'needs-review' (yellow), 'rejected' (red), or null (passed)

export const reviewData = {
    // Step 1 - Company Registration Details
    step1: {
        companyRegistration: {
            legalName: {
                status: 'needs-review',
                reason: 'Resubmission Required: Inconsistent with registration document',
            },
            tradingName: null, // passed
            registrationNumber: {
                status: 'rejected',
                reason: 'Rejected: Registration number is verified to be forged',
            },
            incorporationDate: null,
            jurisdiction: null,
            entityType: null,
            reviewSummary: 'Please review the company legal name and registration number. The legal name does not match the official registration document, and the registration number appears to be invalid.',
        },
        businessProfile: {
            businessAddress: {
                status: 'needs-review',
                reason: 'Resubmission Required: Incomplete address',
            },
            industryClassification: null,
            businessDescription: null,
            phoneNumber: null,
            email: null,
            website: null,
            reviewSummary: 'The business address provided is incomplete. Please provide the full postal address including street, city, and postal code.',
        },
    },

    // Step 2 - UBO/SMO Information
    step2: {
        ubo: [
            {
                index: 0,
                firstName: {
                    status: 'needs-review',
                    reason: 'Resubmission Required: Inconsistent with KYC document',
                },
                lastName: null,
                middleName: null,
                dateOfBirth: null,
                citizenship: {
                    status: 'rejected',
                    reason: 'Rejected: Nationality is a sanctioned or high-risk country',
                },
                position: null,
                controlType: null,
                directOwnership: {
                    status: 'needs-review',
                    reason: 'Resubmission Required: Inconsistent with statutory documents',
                },
                indirectOwnership: null,
            },
        ],
        smo: [],
        uboReviewSummary: 'The UBO information needs correction. Please verify the first name matches the KYC document and update the direct ownership percentage.',
        smoReviewSummary: 'Please review the Senior Management Official details. Ensure that all key executives are listed correctly.',
    },

    // Step 3 - Identity Verification (KYC/PoA)
    step3: {
        controllers: [
            {
                // Controller 1: Only KYC has issue
                index: 0,
                name: 'Alexander Trump Victor Stella',
                citizenship: 'Turkey',
                position: 'Director',
                kyc: {
                    status: 'needs-review',
                    reason: 'Document not matched with submitted data',
                },
                poa: null,
            },
            {
                // Controller 2: Only PoA has issue (Rejected)
                index: 1,
                name: 'John Smith',
                citizenship: 'United States',
                position: 'CEO',
                kyc: null,
                poa: {
                    status: 'rejected',
                    reason: 'Document has expired and cannot be accepted',
                },
            },
            {
                // Controller 3: Both KYC and PoA have issues
                index: 2,
                name: 'Maria Garcia',
                citizenship: 'United Kingdom',
                position: 'CFO',
                kyc: {
                    status: 'rejected',
                    reason: 'Failed facial recognition',
                },
                poa: {
                    status: 'needs-review',
                    reason: 'Address is a non-mailable address',
                },
            },
            {
                // Controller 4: No issues (passed)
                index: 3,
                name: 'Chen Wei',
                citizenship: 'China',
                position: 'COO',
                kyc: null,
                poa: null,
            },
        ],
    },

    // Step 4 - Document Upload
    step4: {
        documents: {
            certificateOfIncorporation: null,
            businessRegistrationCertificate: null,
            articlesOfAssociation: {
                status: 'rejected',
                reason: 'Rejected: Evidence of tampering found',
            },
            registerOfDirectors: {
                status: 'needs-review',
                reason: 'Resubmission Required: Document is incomplete',
            },
            registerOfShareholders: null,
            ownershipDeclaration: null,
            boardResolution: null,
            proofOfAddress: null,
            taxRegistration: null,
        },
        reviewSummary: 'Some documents require attention. The Articles of Association appears to be tampered with and needs replacement. The Register of Directors is incomplete.',
    },
}

// Helper function to get all issues for the modal
export function getAllIssues(modifiedFields = {}, deletedUbos = []) {
    const issues = []

    // Step 1 - Company Registration
    const step1Reg = reviewData.step1.companyRegistration
    if (step1Reg.legalName) {
        issues.push({
            session: 'Session 1',
            section: 'Company Registration Details',
            field: 'Registered Legal Name',
            fieldKey: 'step1.legalName',
            status: modifiedFields['step1.legalName'] ? 'modified' : step1Reg.legalName.status,
            reason: step1Reg.legalName.reason,
        })
    }
    if (step1Reg.registrationNumber) {
        issues.push({
            session: 'Session 1',
            section: 'Company Registration Details',
            field: 'Company Registration Number',
            fieldKey: 'step1.registrationNumber',
            status: modifiedFields['step1.registrationNumber'] ? 'modified' : step1Reg.registrationNumber.status,
            reason: step1Reg.registrationNumber.reason,
        })
    }

    // Step 1 - Business Profile
    const step1Biz = reviewData.step1.businessProfile
    if (step1Biz.businessAddress) {
        issues.push({
            session: 'Session 1',
            section: 'Business Profile',
            field: 'Registered Business Address',
            fieldKey: 'step1.businessAddress',
            status: modifiedFields['step1.businessAddress'] ? 'modified' : step1Biz.businessAddress.status,
            reason: step1Biz.businessAddress.reason,
        })
    }

    // Step 2 - UBO (skip deleted UBOs)
    reviewData.step2.ubo.forEach((ubo, i) => {
        if (deletedUbos.includes(i)) return // Skip deleted UBOs

        if (ubo.firstName) {
            issues.push({
                session: 'Session 2',
                section: 'Company Ownership Structure',
                field: `UBO ${i + 1} - First Name`,
                fieldKey: `step2.ubo.${i}.firstName`,
                status: modifiedFields[`step2.ubo.${i}.firstName`] ? 'modified' : ubo.firstName.status,
                reason: ubo.firstName.reason,
            })
        }
        if (ubo.citizenship) {
            issues.push({
                session: 'Session 2',
                section: 'Company Ownership Structure',
                field: `UBO ${i + 1} - Citizenship`,
                fieldKey: `step2.ubo.${i}.citizenship`,
                status: modifiedFields[`step2.ubo.${i}.citizenship`] ? 'modified' : ubo.citizenship.status,
                reason: ubo.citizenship.reason,
            })
        }
        if (ubo.directOwnership) {
            issues.push({
                session: 'Session 2',
                section: 'Company Ownership Structure',
                field: `UBO ${i + 1} - Direct Ownership`,
                fieldKey: `step2.ubo.${i}.directOwnership`,
                status: modifiedFields[`step2.ubo.${i}.directOwnership`] ? 'modified' : ubo.directOwnership.status,
                reason: ubo.directOwnership.reason,
            })
        }
    })

    // Step 3 - Controllers (KYC/PoA)
    reviewData.step3.controllers.forEach((controller, i) => {
        if (controller.kyc) {
            issues.push({
                session: 'Session 3',
                section: 'Identity Verification',
                field: `Controller ${i + 1} - KYC`,
                fieldKey: `step3.controller.${i}.kyc`,
                status: modifiedFields[`step3.controller.${i}.kyc`] ? 'modified' : controller.kyc.status,
                reason: controller.kyc.reason,
            })
        }
        if (controller.poa) {
            issues.push({
                session: 'Session 3',
                section: 'Identity Verification',
                field: `Controller ${i + 1} - PoA`,
                fieldKey: `step3.controller.${i}.poa`,
                status: modifiedFields[`step3.controller.${i}.poa`] ? 'modified' : controller.poa.status,
                reason: controller.poa.reason,
            })
        }
    })

    // Step 4 - Documents
    const docs = reviewData.step4.documents
    if (docs.articlesOfAssociation) {
        issues.push({
            session: 'Session 4',
            section: 'Document Upload',
            field: 'Articles of Association / Bylaws',
            fieldKey: 'step4.articlesOfAssociation',
            status: modifiedFields['step4.articlesOfAssociation'] ? 'modified' : docs.articlesOfAssociation.status,
            reason: docs.articlesOfAssociation.reason,
        })
    }
    if (docs.registerOfDirectors) {
        issues.push({
            session: 'Session 4',
            section: 'Document Upload',
            field: 'Register of Directors',
            fieldKey: 'step4.registerOfDirectors',
            status: modifiedFields['step4.registerOfDirectors'] ? 'modified' : docs.registerOfDirectors.status,
            reason: docs.registerOfDirectors.reason,
        })
    }

    return issues
}

// Count pending (unmodified) issues
export function getPendingCount(modifiedFields = {}, deletedUbos = []) {
    const issues = getAllIssues(modifiedFields, deletedUbos)
    return issues.filter(issue => issue.status !== 'modified').length
}
