import './Select.css'

function Select({
    label,
    required = false,
    error,
    placeholder = 'Please Select',
    value,
    onChange,
    options = [],
    disabled = false,
    className = '',
    ...props
}) {
    const wrapperClasses = [
        'select-wrapper',
        error && 'error',
        className
    ].filter(Boolean).join(' ')

    const fieldClasses = [
        'select-field',
        !value && 'placeholder'
    ].filter(Boolean).join(' ')

    return (
        <div className={wrapperClasses}>
            {label && (
                <label className="select-label">
                    {label}
                    {required && <span className="required">*</span>}
                </label>
            )}
            <select
                className={fieldClasses}
                value={value}
                onChange={onChange}
                disabled={disabled}
                {...props}
            >
                <option value="" disabled>{placeholder}</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error && <span className="select-error">{error}</span>}
        </div>
    )
}

export default Select
