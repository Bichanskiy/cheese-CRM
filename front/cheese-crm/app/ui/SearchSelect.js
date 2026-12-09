'use client';

import { useId, useState } from 'react';
import '@/app/styles/search-select.css';

function optionLabel(option) {
  return option.name ?? option.label ?? `ID ${option.id}`;
}

export function SearchSelect({
  options,
  value,
  onChange,
  placeholder,
  name,
  disabled = false,
  required = false,
  emptyMessage = 'Ничего не найдено',
  ariaLabel,
  dropdownMode = 'overlay',
}) {
  const listId = useId();
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const availableOptions = options || [];
  const normalizedValue = value ?? '';
  const selected = availableOptions.find(
    (option) => String(option.id) === String(normalizedValue),
  );
  const normalizedQuery = query.trim().toLocaleLowerCase('ru');
  const filteredOptions = availableOptions.filter((option) =>
    optionLabel(option).toLocaleLowerCase('ru').includes(normalizedQuery),
  );

  function close() {
    setOpen(false);
    setEditing(false);
    setQuery('');
    setActiveIndex(-1);
  }

  function selectOption(option) {
    onChange(String(option.id));
    close();
  }

  function handleKeyDown(event) {
    if (disabled) return;

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true);
      if (!filteredOptions.length) return;
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      setActiveIndex((current) => {
        if (current === -1) return direction === 1 ? 0 : filteredOptions.length - 1;
        return (current + direction + filteredOptions.length) % filteredOptions.length;
      });
      return;
    }

    if (event.key === 'Enter' && open && activeIndex >= 0) {
      event.preventDefault();
      const option = filteredOptions[activeIndex];
      if (option) selectOption(option);
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      if (open) event.stopPropagation();
      close();
    }
  }

  return (
    <div
      className="search-select"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <input
        aria-activedescendant={open && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
        aria-autocomplete="list"
        aria-controls={listId}
        aria-expanded={open}
        aria-label={ariaLabel}
        className="search-select__input"
        disabled={disabled}
        onChange={(event) => {
          setQuery(event.target.value);
          setEditing(true);
          setOpen(true);
          setActiveIndex(-1);
          if (normalizedValue !== '') onChange('');
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        required={required}
        role="combobox"
        type="text"
        value={editing ? query : selected ? optionLabel(selected) : ''}
      />
      <input type="hidden" name={name} value={normalizedValue} />
      {open && !disabled && (
        <ul
          className={`search-select__options${dropdownMode === 'inline' ? ' search-select__options--inline' : ''}`}
          id={listId}
          role="listbox"
        >
          {filteredOptions.length ? filteredOptions.map((option, index) => (
            <li
              aria-selected={String(option.id) === String(normalizedValue)}
              className={`search-select__option${index === activeIndex ? ' search-select__option--active' : ''}`}
              id={`${listId}-${index}`}
              key={String(option.id)}
              onClick={() => selectOption(option)}
              onMouseDown={(event) => event.preventDefault()}
              onMouseEnter={() => setActiveIndex(index)}
              role="option"
            >
              {optionLabel(option)}
            </li>
          )) : (
            <li className="search-select__empty">{emptyMessage}</li>
          )}
        </ul>
      )}
    </div>
  );
}
