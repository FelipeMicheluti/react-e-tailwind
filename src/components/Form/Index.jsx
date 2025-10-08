import React, { useState } from 'react';
import Card from '../components/Card';

// Componente reutilizável para os campos do formulário
const FormField = ({ id, label, type, name, value, onChange, onBlur, error }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
            {label}
        </label>
        {type === 'textarea' ? (
            <textarea
                id={id}
                name={name}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                rows="4"
                className={`w-full p-2 border rounded-md transition-colors ${error ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-300 focus:border-red-500'} focus:outline-none focus:ring-2 focus:ring-red-500`}
                aria-invalid={!!error}
                aria-describedby={error ? `${id}-error` : undefined}
            />
        ) : (
            <input
                id={id}
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                className={`w-full p-2 border rounded-md transition-colors ${error ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-300 focus:border-red-500'} focus:outline-none focus:ring-2 focus:ring-red-500`}
                aria-invalid={!!error}
                aria-describedby={error ? `${id}-error` : undefined}
            />
        )}
        {error && <p id={`${id}-error`} className="text-red-600 text-xs mt-1">{error}</p>}
    </div>
);


const SettingsPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = (data) => {
    const newErrors = {};
    if (!data.name || data.name.length < 2) {
      newErrors.name = 'O nome é obrigatório e precisa ter no mínimo 2 caracteres.';
    }
    if (!data.email) {
      newErrors.email = 'O email é obrigatório.';
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
      newErrors.email = 'O formato do email é inválido.';
    }
    if (!data.message || data.message.length < 10) {
      newErrors.message = 'A mensagem é obrigatória e precisa ter no mínimo 10 caracteres.';
    }
    return newErrors;
  };

  const isFormValid = Object.keys(validate(formData)).length === 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if(errors[name]) {
        const newErrors = validate({...formData, [name]: value});
        setErrors(newErrors);
    }
  };

  const handleBlur = (e) => {
      const { name } = e.target;
      const newErrors = validate(formData);
      if (newErrors[name]) {
          setErrors(prev => ({...prev, [name]: newErrors[name]}))
      } else {
          const {[name]: removed, ...rest} = errors;
          setErrors(rest);
      }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      setSubmitSuccess(false);
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setFormData({ name: '', email: '', message: '' });
        setErrors({});
        setTimeout(() => setSubmitSuccess(false), 3000);
      }, 1500);
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-2xl mx-auto">
        <Card>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Formulário de Contato</h2>
            <p className="text-gray-600 mb-6">Preencha os campos abaixo para nos enviar uma mensagem.</p>
            
            {submitSuccess && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-md relative mb-4" role="alert">
                    <strong className="font-bold">Sucesso!</strong>
                    <span className="block sm:inline"> Sua mensagem foi enviada.</span>
                </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
                <div className="space-y-4">
                    <FormField 
                        id="name"
                        label="Nome Completo"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.name}
                    />
                     <FormField 
                        id="email"
                        label="Email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.email}
                    />
                    <FormField 
                        id="message"
                        label="Sua Mensagem"
                        type="textarea"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.message}
                    />
                </div>
                <div className="mt-6">
                    <button 
                        type="submit"
                        disabled={!isFormValid || isSubmitting}
                        className="w-full bg-red-500 text-white font-bold py-3 px-4 rounded-md transition-colors
                                   hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500
                                   disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
                    </button>
                </div>
            </form>
        </Card>
    </div>
  );
};

export default SettingsPage;
