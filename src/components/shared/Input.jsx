import React from 'react';
import { colors } from '../../styles/colors';

export const Input = ({
  type = 'text',
  placeholder = '',
  value,
  onChange,
  label,
  error,
  ...props
}) => {
  return (
    <div style={{ marginBottom: '16px', width: '100%' }}>
      {label && (
        <label style={{ 
          display: 'block', 
          marginBottom: '8px', 
          fontWeight: '600',
          color: colors.dark 
        }}>
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{
          width: '100%',
          padding: '12px 16px',
          fontSize: '16px',
          border: `1px solid ${error ? colors.error : colors.gray300}`,
          borderRadius: '8px',
          fontFamily: 'inherit',
          transition: 'all 0.2s ease',
        }}
        {...props}
      />
      {error && (
        <p style={{ color: colors.error, fontSize: '14px', marginTop: '4px' }}>
          {error}
        </p>
      )}
    </div>
  );
};