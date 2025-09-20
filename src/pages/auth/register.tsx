import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  Input,
  Divider
} from '@heroui/react';
import { Icon } from '@iconify/react';
import { useAuth } from '../../contexts/AuthContext';

export default function Register() {
  const history = useHistory();
  const { register, isLoading } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    company_name: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData.company_name.trim()) {
      newErrors.company_name = 'Company name is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    try {
      const success = await register(formData);
      if (success) {
        history.push('/dashboard');
      }
    } catch (error) {
      console.error('Registration error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-secondary/5 to-primary/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-2xl mx-auto mb-4">
            <Icon icon="lucide:users" className="text-white text-3xl" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">HRM<span className="text-primary">GO</span></h1>
          <p className="text-default-500 mt-2">Create your account</p>
        </div>

        {/* Registration Card */}
        <Card className="shadow-2xl border-0 bg-background/80 backdrop-blur-md">
          <CardHeader className="pb-2 pt-6 px-6">
            <div className="text-center w-full">
              <h2 className="text-2xl font-bold text-foreground">Get Started</h2>
              <p className="text-default-500 mt-1">Create your HRM account</p>
            </div>
          </CardHeader>
          <CardBody className="px-6 py-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="text"
                label="Full Name"
                placeholder="Enter your full name"
                value={formData.name}
                onValueChange={(value) => handleInputChange('name', value)}
                isInvalid={!!errors.name}
                errorMessage={errors.name}
                startContent={<Icon icon="lucide:user" className="text-default-400" />}
                variant="bordered"
                size="lg"
                className="w-full"
              />
              
              <Input
                type="email"
                label="Email"
                placeholder="Enter your email"
                value={formData.email}
                onValueChange={(value) => handleInputChange('email', value)}
                isInvalid={!!errors.email}
                errorMessage={errors.email}
                startContent={<Icon icon="lucide:mail" className="text-default-400" />}
                variant="bordered"
                size="lg"
                className="w-full"
              />
              
              <Input
                type="text"
                label="Company Name"
                placeholder="Enter your company name"
                value={formData.company_name}
                onValueChange={(value) => handleInputChange('company_name', value)}
                isInvalid={!!errors.company_name}
                errorMessage={errors.company_name}
                startContent={<Icon icon="lucide:building" className="text-default-400" />}
                variant="bordered"
                size="lg"
                className="w-full"
              />
              
              <Input
                type="password"
                label="Password"
                placeholder="Create a password"
                value={formData.password}
                onValueChange={(value) => handleInputChange('password', value)}
                isInvalid={!!errors.password}
                errorMessage={errors.password}
                startContent={<Icon icon="lucide:lock" className="text-default-400" />}
                variant="bordered"
                size="lg"
                className="w-full"
              />
              
              <Input
                type="password"
                label="Confirm Password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onValueChange={(value) => handleInputChange('confirmPassword', value)}
                isInvalid={!!errors.confirmPassword}
                errorMessage={errors.confirmPassword}
                startContent={<Icon icon="lucide:lock" className="text-default-400" />}
                variant="bordered"
                size="lg"
                className="w-full"
              />
              
              <Button
                type="submit"
                color="primary"
                size="lg"
                className="w-full font-semibold"
                isLoading={isLoading}
                disabled={isLoading}
              >
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </Button>
            </form>
            
            <Divider className="my-6" />
            
            <div className="text-center">
              <p className="text-default-500 text-sm">
                Already have an account?{' '}
                <Button
                  variant="light"
                  size="sm"
                  className="text-primary p-0 h-auto"
                  onPress={() => history.push('/login')}
                >
                  Sign in
                </Button>
              </p>
            </div>
          </CardBody>
        </Card>
        
        {/* Terms */}
        <div className="mt-6 text-center">
          <p className="text-xs text-default-400">
            By creating an account, you agree to our{' '}
            <Button variant="light" size="sm" className="text-primary p-0 h-auto text-xs">
              Terms of Service
            </Button>
            {' '}and{' '}
            <Button variant="light" size="sm" className="text-primary p-0 h-auto text-xs">
              Privacy Policy
            </Button>
          </p>
        </div>
      </div>
    </div>
  );
}