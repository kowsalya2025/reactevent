import React from "react";

export default class RegistrationFormClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      contact: "",
      preferences: "",
      errors: {}
    };
  }

  validate = () => {
    const errs = {};
    if (!this.state.name.trim()) errs.name = "Name is required";
    if (!this.state.contact.trim()) errs.contact = "Contact is required";
    return errs;
  };

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const errors = this.validate();
    this.setState({ errors });
    if (Object.keys(errors).length === 0) {
      // call parent onSubmit
      this.props.onSubmit({ name: this.state.name, contact: this.state.contact, preferences: this.state.preferences });
    }
  };

  render() {
    const { name, contact, preferences, errors } = this.state;
    return (
      <form onSubmit={this.handleSubmit} style={{ marginTop: 16, border: "1px solid #eee", padding: 12, borderRadius: 6 }}>
        <h4>Register</h4>
        <div>
          <label>Name</label><br />
          <input name="name" value={name} onChange={this.handleChange} />
          {errors.name && <div style={{ color: "red" }}>{errors.name}</div>}
        </div>

        <div>
          <label>Contact</label><br />
          <input name="contact" value={contact} onChange={this.handleChange} />
          {errors.contact && <div style={{ color: "red" }}>{errors.contact}</div>}
        </div>

        <div>
          <label>Preferences</label><br />
          <input name="preferences" value={preferences} onChange={this.handleChange} />
        </div>

        <button type="submit" style={{ marginTop: 8 }}>Submit Registration</button>
      </form>
    );
  }
}
