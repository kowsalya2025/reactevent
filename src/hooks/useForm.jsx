import { useState } from "react";

export default function useForm(initial = {}, validate) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setValues(v => ({ ...v, [name]: value }));
    if (validate) setErrors(validate({ ...values, [name]: value }) || {});
  }

  function handleSubmit(onSubmit) {
    return e => {
      e.preventDefault();
      const errs = validate ? validate(values) : {};
      setErrors(errs || {});
      if (!errs || Object.keys(errs).length === 0) onSubmit(values);
    };
  }

  return { values, errors, handleChange, handleSubmit, setValues };
}
