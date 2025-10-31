import { useState } from 'react';
import { motion } from 'framer-motion';

const DynamicForm = () => {
    // Field definitions array - the core of our dynamic approach
    const fieldDefinitions = [
        {
            name: "fullName",
            label: "Full Name",
            type: "text",
            placeholder: "Enter your full name",
            required: true,
            minLength: 2,
            maxLength: 50
        },
        {
            name: "email",
            label: "Email Address",
            type: "email",
            placeholder: "Enter your email",
            required: true,
            minLength: 5,
            maxLength: 50,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        },
        {
            name: "phone",
            label: "Phone Number",
            type: "tel",
            placeholder: "Enter your phone number",
            required: true,
            minLength: 10,
            maxLength: 15,
            pattern: /^[\+]?[1-9][\d]{0,15}$/
        },
        {
            name: "age",
            label: "Age",
            type: "number",
            placeholder: "Enter your age",
            required: true,
            min: 18,
            max: 100
        },
        {
            name: "gender",
            label: "Gender",
            type: "select",
            placeholder: "Select your gender",
            required: true,
            options: ["Male", "Female", "Other", "Prefer not to say"]
        },
        {
            name: "address",
            label: "Address",
            type: "text",
            placeholder: "Enter your address",
            required: true,
            minLength: 10,
            maxLength: 100
        },
        {
            name: "city",
            label: "City",
            type: "text",
            placeholder: "Enter your city",
            required: true,
            minLength: 2,
            maxLength: 50
        },
        {
            name: "country",
            label: "Country",
            type: "text",
            placeholder: "Enter your country",
            required: true,
            minLength: 2,
            maxLength: 50
        },
        {
            name: "postalCode",
            label: "Postal Code",
            type: "text",
            placeholder: "Enter your postal code",
            required: true,
            minLength: 3,
            maxLength: 10,
            pattern: /^[A-Za-z0-9\s\-]{3,10}$/
        },
        {
            name: "password",
            label: "Password",
            type: "password",
            placeholder: "Enter your password",
            required: true,
            minLength: 8,
            maxLength: 50,
            pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
        },
        {
            name: "confirmPassword",
            label: "Confirm Password",
            type: "password",
            placeholder: "Confirm your password",
            required: true,
            minLength: 8,
            maxLength: 50
        },
        {
            name: "username",
            label: "Username",
            type: "text",
            placeholder: "Enter your username",
            required: true,
            minLength: 3,
            maxLength: 20,
            pattern: /^[a-zA-Z0-9_]{3,20}$/
        },
        {
            name: "jobTitle",
            label: "Job Title",
            type: "text",
            placeholder: "Enter your job title",
            required: false,
            minLength: 2,
            maxLength: 50
        },
        {
            name: "company",
            label: "Company",
            type: "text",
            placeholder: "Enter your company name",
            required: false,
            minLength: 2,
            maxLength: 50
        },
        {
            name: "website",
            label: "Website",
            type: "url",
            placeholder: "Enter your website URL",
            required: false,
            pattern: /^https?:\/\/.+\..+/
        },
        {
            name: "linkedin",
            label: "LinkedIn Profile",
            type: "url",
            placeholder: "Enter your LinkedIn URL",
            required: false,
            pattern: /^https:\/\/www\.linkedin\.com\/in\/.+/
        },
        {
            name: "github",
            label: "GitHub Profile",
            type: "url",
            placeholder: "Enter your GitHub URL",
            required: false,
            pattern: /^https:\/\/github\.com\/.+/
        },
        {
            name: "bio",
            label: "Bio",
            type: "textarea",
            placeholder: "Tell us about yourself",
            required: false,
            minLength: 10,
            maxLength: 500
        },
        {
            name: "interests",
            label: "Interests",
            type: "text",
            placeholder: "Enter your interests (comma separated)",
            required: false,
            minLength: 5,
            maxLength: 200
        },
        {
            name: "agreeToTerms",
            label: "I agree to the Terms and Conditions",
            type: "checkbox",
            required: true
        }
    ];

    // State management
    const [formData, setFormData] = useState(
        fieldDefinitions.reduce((acc, field) => {
            acc[field.name] = field.type === 'checkbox' ? false : '';
            return acc;
        }, {})
    );

    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Single generic validation function - the smart trick!
    const validateField = (name, value) => {
        const field = fieldDefinitions.find(f => f.name === name);
        if (!field) return '';

        // Required field validation
        if (field.required) {
            if (field.type === 'checkbox' && !value) {
                return `${field.label} is required`;
            }
            if (field.type !== 'checkbox' && (!value || value.toString().trim() === '')) {
                return `${field.label} is required`;
            }
        }

        // Skip other validations if field is empty and not required
        if (!field.required && (!value || value.toString().trim() === '')) {
            return '';
        }

        // Length validations
        if (field.minLength && value.length < field.minLength) {
            return `${field.label} must be at least ${field.minLength} characters`;
        }
        if (field.maxLength && value.length > field.maxLength) {
            return `${field.label} must not exceed ${field.maxLength} characters`;
        }

        // Number validations
        if (field.type === 'number') {
            const numValue = Number(value);
            if (field.min && numValue < field.min) {
                return `${field.label} must be at least ${field.min}`;
            }
            if (field.max && numValue > field.max) {
                return `${field.label} must not exceed ${field.max}`;
            }
        }

        // Pattern validation
        if (field.pattern && !field.pattern.test(value)) {
            switch (field.name) {
                case 'email':
                    return 'Please enter a valid email address';
                case 'phone':
                    return 'Please enter a valid phone number';
                case 'password':
                    return 'Password must contain at least 8 characters, including uppercase, lowercase, number and special character';
                case 'username':
                    return 'Username can only contain letters, numbers and underscores';
                case 'postalCode':
                    return 'Please enter a valid postal code';
                case 'website':
                case 'linkedin':
                case 'github':
                    return 'Please enter a valid URL';
                default:
                    return `${field.label} format is invalid`;
            }
        }

        // Confirm password validation
        if (name === 'confirmPassword' && value !== formData.password) {
            return 'Passwords do not match';
        }

        return '';
    };

    // Handle input changes
    const handleChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));

        // Real-time validation
        const error = validateField(name, value);
        setErrors(prev => ({ ...prev, [name]: error }));

        // Also validate confirm password when password changes
        if (name === 'password' && formData.confirmPassword) {
            const confirmError = validateField('confirmPassword', formData.confirmPassword);
            setErrors(prev => ({ ...prev, confirmPassword: confirmError }));
        }
    };

    // Check if form is valid
    const isFormValid = () => {
        return fieldDefinitions.every(field => {
            const error = validateField(field.name, formData[field.name]);
            return error === '';
        });
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate all fields
        const newErrors = {};
        fieldDefinitions.forEach(field => {
            const error = validateField(field.name, formData[field.name]);
            if (error) newErrors[field.name] = error;
        });

        setErrors(newErrors);

        // If no errors, show success
        if (Object.keys(newErrors).length === 0) {
            setIsSubmitted(true);
            console.log('Form submitted successfully:', formData);
        }
    };

    // Render different input types
    const renderInput = (field) => {
        const baseClasses = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent transition-all duration-200 bg-white/90 backdrop-blur-sm";
        const focusStyle = { '--tw-ring-color': '#003566' };
        const errorClasses = errors[field.name] ? "border-red-500 focus:ring-red-500" : "";

        switch (field.type) {
            case 'select':
                return (
                    <select
                        value={formData[field.name]}
                        onChange={(e) => handleChange(field.name, e.target.value)}
                        className={`${baseClasses} ${errorClasses}`}
                        style={focusStyle}
                    >
                        <option value="">{field.placeholder}</option>
                        {field.options.map(option => (
                            <option key={option} value={option}>{option}</option>
                        ))}
                    </select>
                );

            case 'textarea':
                return (
                    <textarea
                        value={formData[field.name]}
                        onChange={(e) => handleChange(field.name, e.target.value)}
                        placeholder={field.placeholder}
                        rows={4}
                        className={`${baseClasses} ${errorClasses} resize-none`}
                        style={focusStyle}
                    />
                );

            case 'checkbox':
                return (
                    <div className="flex items-center space-x-3">
                        <input
                            type="checkbox"
                            checked={formData[field.name]}
                            onChange={(e) => handleChange(field.name, e.target.checked)}
                            className="w-5 h-5 border-gray-300 rounded focus:ring-2"
                            style={{ color: '#003566', '--tw-ring-color': '#003566' }}
                        />
                        <label className="text-gray-700 select-none cursor-pointer">
                            {field.label}
                        </label>
                    </div>
                );

            default:
                return (
                    <input
                        type={field.type}
                        value={formData[field.name]}
                        onChange={(e) => handleChange(field.name, e.target.value)}
                        placeholder={field.placeholder}
                        className={`${baseClasses} ${errorClasses}`}
                        style={focusStyle}
                    />
                );
        }
    };

    if (isSubmitted) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="min-h-screen flex items-center justify-center p-4" style={{ background: 'linear-gradient(to bottom right, #000814, #001d3d, #003566)' }}
            >
                <motion.div
                    initial={{ y: 50 }}
                    animate={{ y: 0 }}
                    className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 text-center max-w-md w-full"
                >
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: 'linear-gradient(to right, #780000, #003566)' }}>
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Success!</h2>
                    <p className="text-gray-600 mb-6">Form submitted successfully!</p>
                    <button
                        onClick={() => {
                            setIsSubmitted(false);
                            setFormData(fieldDefinitions.reduce((acc, field) => {
                                acc[field.name] = field.type === 'checkbox' ? false : '';
                                return acc;
                            }, {}));
                            setErrors({});
                        }}
                        className="text-white px-6 py-2 rounded-lg transition-colors"
                        style={{ backgroundColor: '#003566' }}
                        onMouseEnter={(e) => e.target.style.backgroundColor = '#001d3d'}
                        onMouseLeave={(e) => e.target.style.backgroundColor = '#003566'}
                    >
                        Submit Another Form
                    </button>
                </motion.div>
            </motion.div>
        );
    }

    return (
        <div className="min-h-screen py-8 px-4" style={{ background: 'linear-gradient(to bottom right, #000814, #001d3d, #003566)' }}>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl mx-auto"
            >
                <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden"
                >
                    <div className="p-6" style={{ background: 'linear-gradient(to right, #001d3d, #780000, #003566)' }}>
                        <h1 className="text-3xl font-bold text-white text-center">
                            Dynamic Form Validation
                        </h1>
                        <p className="text-slate-200 text-center mt-2">
                            20 fields, 1 validation function - Smart & Dynamic
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {fieldDefinitions.map((field, index) => (
                                <motion.div
                                    key={field.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05, duration: 0.3 }}
                                    className={field.type === 'textarea' || field.type === 'checkbox' ? 'md:col-span-2' : ''}
                                >
                                    {field.type !== 'checkbox' && (
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            {field.label}
                                            {field.required && <span className="text-red-500 ml-1">*</span>}
                                        </label>
                                    )}

                                    {renderInput(field)}

                                    {errors[field.name] && (
                                        <motion.p
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-red-500 text-sm mt-1"
                                        >
                                            {errors[field.name]}
                                        </motion.p>
                                    )}
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                            className="mt-8 text-center"
                        >
                            <button
                                type="submit"
                                disabled={!isFormValid()}
                                className={`px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl ${!isFormValid() ? 'cursor-not-allowed opacity-50' : ''}`}
                                style={isFormValid() ? {
                                    background: 'linear-gradient(to right, #001d3d, #780000, #003566)',
                                    backgroundSize: '200% 100%',
                                    transition: 'background-position 0.3s ease'
                                } : { background: '#9ca3af' }}
                            >
                                Submit Form
                            </button>
                        </motion.div>
                    </form>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default DynamicForm;