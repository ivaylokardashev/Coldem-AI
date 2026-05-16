// file: /components/FormField.js

const FormField = ({ label, name, value, onChange }) => {
  return (
    <div className="form-field">
      <label>{label}</label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        rows="3"
        className="text-input"
      />
    </div>
  );
};

export default FormField;