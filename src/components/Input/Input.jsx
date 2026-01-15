import './Input.css'

function Input({
    label,
    required = false,
    error,
    hint,
    type = 'text',
    placeholder,
    value,
    onChange,
    disabled = false,
    className = '',
    textarea = false,
    rows = 4,
    ...props
}) {
    const wrapperClasses = [
        'input-wrapper',
        error && 'error',
        className
    ].filter(Boolean).join(' ')

    const InputComponent = textarea ? 'textarea' : 'input'

    return (
        <div className={wrapperClasses}>
            {label && (
                <label className="input-label">
                    {label}
                    {required && <span className="required">*</span>}
                </label>
            )}
            <InputComponent
                type={textarea ? undefined : type}
                className={`input-field ${textarea ? 'textarea' : ''}`}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                disabled={disabled}
                rows={textarea ? rows : undefined}
                {...props}
            />
            {error && <span className="input-error">{error}</span>}
            {hint && !error && <span className="input-hint">{hint}</span>}
        </div>
    )
}

export default Input
