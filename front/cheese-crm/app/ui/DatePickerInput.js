'use client';

export function DatePickerInput({ className, onClick, type = 'date', ...props }) {
  function handleClick(event) {
    const input = event.currentTarget;
    onClick?.(event);

    if (!event.defaultPrevented && !input.disabled && !input.readOnly
      && typeof input.showPicker === 'function') {
      input.showPicker();
    }
  }

  return (
    <input
      {...props}
      className={['date-picker-input', className].filter(Boolean).join(' ')}
      onClick={handleClick}
      type={type}
    />
  );
}
