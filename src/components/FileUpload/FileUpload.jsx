import './FileUpload.css'

function FileUpload({
    label,
    required = false,
    hint,
    files = [],
    error,
    onFilesChange,
    className = ''
}) {
    const handleDrop = (e) => {
        e.preventDefault()
        // In a real app, handle file drop here
    }

    const handleDragOver = (e) => {
        e.preventDefault()
    }

    return (
        <div className={`file-upload-wrapper ${className}`}>
            {label && (
                <label className="file-upload-label">
                    {label}
                    {required && <span className="required">*</span>}
                </label>
            )}
            {hint && <p className="file-upload-hint">{hint}</p>}

            <div
                className="file-upload-dropzone"
                onDrop={handleDrop}
                onDragOver={handleDragOver}
            >
                <div className="file-upload-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                </div>
                <p className="file-upload-text">
                    Drag & drop files here, or <span className="link">click to upload</span>
                </p>
            </div>

            {files.length > 0 && (
                <div className="file-upload-list">
                    {files.map((file, index) => (
                        <div key={index} className="file-upload-item">
                            <div className="file-upload-item-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.5">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                    <polyline points="14 2 14 8 20 8" />
                                </svg>
                                <button className="file-upload-item-remove">×</button>
                            </div>
                            <span className="file-upload-item-name">{file.name}</span>
                        </div>
                    ))}
                </div>
            )}

            {error && (
                <div className="file-upload-error">
                    <div className="file-upload-error-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="8" x2="12" y2="12" />
                            <line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                    </div>
                    {error}
                </div>
            )}
        </div>
    )
}

export default FileUpload
