import React, { useState } from "react";
import { Form, Button, Container, Row, Col } from "react-bootstrap";

function SignupScreen() {
  const [formValues, setFormValues] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmpassword: "",
    phonenumber: "",
    gender: "",
    userType: "",
    termsAccepted: false,
  });

  const [formErrors, setFormErrors] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmpassword: "",
    phonenumber: "",
    gender: "",
    userType: "",
    termsAccepted: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type == "checkbox" ? checked : value;

    setFormValues({
      ...formValues,
      [name]: newValue,
    });
    validateField(name, newValue);
  };

  const getValidationClass = (name) => {
    if (formValues[name] === "") return "";
    return formErrors[name] ? "is-invalid" : "is-valid";
  };

  const isFormValid = () => {
    return (
      Object.values(formErrors).every((error) => error === null) &&
      Object.values(formValues).every(
        (value) => value !== "" && value !== false
      )
    );
  };

  const validateField = (name, value) => {
    let errorMessage = null;
    switch (name) {
      case "firstname":
        if (!value) {
          errorMessage = "This field is required";
        }
        break;
      case "lastname":
        if (!value) {
          errorMessage = "This field is required";
        }
        break;
      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          errorMessage = "Invalid email format";
        }
        break;
      case "password":
        if (value.length < 6) {
          errorMessage = "Password must contain atleast 6 characters";
        }
        break;
      case "confirmpassword":
        if (value !== formValues.password) {
          errorMessage = "Password did not match";
        }
        break;
      case "phonenumber":
        if (!value || value.length < 10) {
          errorMessage = "Phone number must contain atleast 10 digits";
        }
        break;
      case "gender":
        if (!value) {
          errorMessage = "Please select gender";
        }
        break;
      case "userType":
        if (!value) {
          errorMessage = "Please select user type";
        }
        break;
      case "termsAccepted":
        if (!value) {
          errorMessage = "Terms and conditions must be accepted";
        }
        break;
      default:
        break;
    }
    setFormErrors({
      ...formErrors,
      [name]: errorMessage,
    });
  };

  return (
    <>
      <Container>
        <Row>
          <Col md="3"></Col>
          <Col md="6">
            <Form>
              <br />
              <h3 className="text-center">Signup Here</h3>

              <Form.Group controlId="firstname">
                <Form.Label>First Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your first name"
                  name="firstname"
                  value={formValues.firstname}
                  onChange={handleChange}
                  isInvalid={!!formErrors.firstname}
                  className={getValidationClass("firstname")}
                ></Form.Control>
                <Form.Control.Feedback type="invalid">
                  {formErrors.firstname}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId="lastname" className="mt-3">
                <Form.Label>Last Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your last name"
                  name="lastname"
                  value={formValues.lastname}
                  onChange={handleChange}
                  isInvalid={!!formErrors.lastname}
                  className={getValidationClass("lastname")}
                ></Form.Control>
                <Form.Control.Feedback type="invalid">
                  {formErrors.lastname}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId="email" className="mt-3">
                <Form.Label>Email ID</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter your email id"
                  name="email"
                  value={formValues.email}
                  onChange={handleChange}
                  isInvalid={!!formErrors.email}
                  className={getValidationClass("email")}
                ></Form.Control>
                <Form.Control.Feedback type="invalid">
                  {formErrors.email}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId="pass1" className="mt-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter your password"
                  name="password"
                  value={formValues.password}
                  onChange={handleChange}
                  isInvalid={!!formErrors.password}
                  className={getValidationClass("password")}
                ></Form.Control>
                <Form.Control.Feedback type="invalid">
                  {formErrors.password}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId="pass2" className="mt-3">
                <Form.Label>Confirm Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Confirm your password"
                  name="confirmpassword"
                  value={formValues.confirmpassword}
                  onChange={handleChange}
                  isInvalid={!!formErrors.confirmpassword}
                  className={getValidationClass("confirmpassword")}
                ></Form.Control>
                <Form.Control.Feedback type="invalid">
                  {formErrors.confirmpassword}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId="number" className="mt-3">
                <Form.Label>Mobile Number</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="Enter your mobile number"
                  name="phonenumber"
                  value={formValues.phonenumber}
                  onChange={handleChange}
                  isInvalid={!!formErrors.phonenumber}
                  className={getValidationClass("phonenumber")}
                ></Form.Control>
                <Form.Control.Feedback type="invalid">
                  {formErrors.phonenumber}
                </Form.Control.Feedback>
              </Form.Group>
              <br/>
              <Form.Select
                aria-label="select gender"
                name="gender"
                value={formValues.gender}
                onChange={handleChange}
                isInvalid={!!formErrors.gender}
                className={getValidationClass("gender")}
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </Form.Select>
              <Form.Control.Feedback type="invalid">
                {formErrors.gender}
              </Form.Control.Feedback>

              <div key={`inline-radio`} className="mt-3">
                <Form.Check
                  inline
                  label="Student"
                  name="userType"
                  value="student"
                  checked={formValues.userType==="student"}
                  onChange={handleChange}
                  type="radio"
                  id={`inline-radio-1`}
                  isInvalid={!!formErrors.userType}
                  className={getValidationClass("userType")}
                />
                <Form.Check
                  inline
                  label="Professional"
                  name="userType"
                  value="professional"
                  checked={formValues.userType==="professional"}
                  onChange={handleChange}
                  type="radio"
                  id={`inline-radio-2`}
                  isInvalid={!!formErrors.userType}
                  className={getValidationClass("userType")}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.userType}
                </Form.Control.Feedback>
              </div>

              <Form.Group className="mt-3">
                <Form.Check
                  required
                  label="I here by agree the terms and conditions"
                  feedback="You must agree before submitting"
                  name="termsAccepted"
                  value={formValues.termsAccepted}
                  onChange={handleChange}
                  isInvalid={!!formErrors.termsAccepted}
                  className={getValidationClass("termsAccepted")}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.termsAccepted}
                </Form.Control.Feedback>
              </Form.Group>

              <Button
                className="mt-3"
                variant="success"
                disabled={!isFormValid()}
              >
                Register
              </Button>
            </Form>
          </Col>
          <Col md="3"></Col>
        </Row>
      </Container>
    </>
  );
}

export default SignupScreen;
