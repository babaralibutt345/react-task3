// Signup.jsx
import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './Signup.css';
import logo from '../assets/logo.png';

const Signup = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <div className="signup-page">
            <div className="background-text">charitydirect</div>
            <div className="form-container">
                <div className="mb-4">
                    <img src={logo} className='img-fluid' width={194} height={40} alt="" />
                </div>

                <h4 className="mb-3">Please Enter Your Personal Details here.</h4>
                <p className="mb-4">
                    Get started with CharityDirect and simplify QCDs, automate receipts,
                    compliance made effortless.
                </p>

                <form>
                    <div className="mb-3">
                        <input type="text" className="form-control" placeholder="First Name" />
                    </div>

                    <div className="mb-3">
                        <input type="text" className="form-control" placeholder="Last Name" />
                    </div>

                    <div className="mb-3">
                        <input type="email" className="form-control" placeholder="E-mail" />
                    </div>

                    <div className="mb-3 position-relative">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            className="form-control pr-5"
                            placeholder="Create Password"
                        />
                        <i
                            className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'} position-absolute end-0 top-50 translate-middle-y me-3`}
                            style={{ cursor: 'pointer' }}
                            onClick={() => setShowPassword(!showPassword)}
                        ></i>
                    </div>

                    <div className="mb-4 position-relative">
                        <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            className="form-control pr-5"
                            placeholder="Confirm Password"
                        />
                        <i
                            className={`fa-regular ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'} position-absolute end-0 top-50 translate-middle-y me-3`}
                            style={{ cursor: 'pointer' }}
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        ></i>
                    </div>

                    <button type="submit" className="btn btn-light fw-bold w-100 rounded-pill">
                        Create Account
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Signup;
