'use client';

import { useState } from 'react';
import '@/app/styles/search-select.css';

export function SearchSelect({ options, value, onChange, placeholder, name }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const availableOptions = options || [];
  const selected = availableOptions.find((option) => String(option.id) === String(value));
  const filteredOptions = availableOptions.filter((option) =>
    (option.name || option.label || '').toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div
      className="search-select"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <input
        className="search-select__input"
        type="text"
        value={query || selected?.name || selected?.label || ''}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          onChange('');
        }}
        onFocus={() => setOpen(true)}
        placeholder={placeholder}
        required={!!value}
      />
      <input type="hidden" name={name} value={value ?? ''} />
      {open && filteredOptions.length > 0 && (
        <ul className="search-select__options">
          {filteredOptions.map((o) => (
            <li
              className="search-select__option"
              key={o.id}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                setQuery('');
                onChange(String(o.id));
                setOpen(false);
              }}
            >
              {o.name || o.label || `ID ${o.id}`}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
