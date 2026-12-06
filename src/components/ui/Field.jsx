import { useEffect, useId } from 'react';

export function Field({ label, name, error, hint, as = 'input', options = [], placeholder, className = '', ...rest }) {
  const id = useId();
  const fieldId = `${id}-${name}`;
  const errorId = `${fieldId}-error`;
  const common = {
    id: fieldId,
    name,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': error ? errorId : hint ? `${fieldId}-hint` : undefined,
  };

  let control;
  if (as === 'select') {
    control = (
      <select {...common} {...rest}>
        <option value="" disabled>{placeholder || 'Select an option'}</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    );
  } else if (as === 'textarea') {
    control = <textarea placeholder={placeholder} {...common} {...rest} />;
  } else {
    control = <input placeholder={placeholder} {...common} {...rest} />;
  }

  return (
    <div className={`field ${error ? 'field-error' : ''} ${className}`}>
      <label htmlFor={fieldId}>{label}</label>
      {control}
      {error ? <p className="field-message" id={errorId} role="alert">{error}</p> : hint ? <p className="field-hint" id={`${fieldId}-hint`}>{hint}</p> : null}
    </div>
  );
}

// Moves focus to the first invalid field after a failed submit.
export function useFocusFirstError(errors, formRef, attempt) {
  useEffect(() => {
    const first = Object.keys(errors)[0];
    if (!first || !formRef.current) return;
    formRef.current.querySelector(`[name="${first}"]`)?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt]);
}
