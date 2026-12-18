interface AccountEditableFieldProps {
  label: string;
  type?: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  value: string;
  onChange: (value: string) => void;
  noNumber?: boolean;
}

const SignUpField = ({
  label,
  type = 'text',
  required = false,
  minLength = 3,
  maxLength = 50,
  value,
  onChange,
  noNumber = false,
}: AccountEditableFieldProps) => {
  return (
    <div className='signup-field-wrapper'>
      <label>{label}</label>
      <input
        type={type}
        required={required}
        minLength={minLength}
        maxLength={maxLength}
        value={value}
        onChange={(e) => {
          onChange(
            noNumber ? e.target.value.replace(/[0-9]/g, '') : e.target.value,
          );
        }}
      />
    </div>
  );
};

export default SignUpField;
