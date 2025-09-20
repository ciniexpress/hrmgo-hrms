import React, { useState, useRef } from 'react';
import { useHistory } from 'react-router-dom';
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  Input,
  Divider,
  Switch,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Spinner
} from '@heroui/react';
import { Icon } from '@iconify/react';
import { useAuth } from '../../contexts/AuthContext';

export default function Login() {
  const history = useHistory();
  const { login, isLoading } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isFaceModalOpen, setIsFaceModalOpen] = useState(false);
  const [isFaceLoading, setIsFaceLoading] = useState(false);
  const [faceError, setFaceError] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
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
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    try {
      const success = await login(formData.email, formData.password);
      if (success) {
        history.push('/dashboard');
      }
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  const startFaceRecognition = async () => {
    try {
      setIsFaceLoading(true);
      setFaceError('');
      
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: 640, 
          height: 480,
          facingMode: 'user'
        } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }
      
      setIsFaceModalOpen(true);
    } catch (error) {
      console.error('Camera access error:', error);
      setFaceError('Camera access denied. Please allow camera access to use face recognition.');
    } finally {
      setIsFaceLoading(false);
    }
  };

  const captureFace = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    try {
      setIsFaceLoading(true);
      
      const canvas = canvasRef.current;
      const video = videoRef.current;
      const context = canvas.getContext('2d');
      
      if (!context) return;
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0);
      
      // Convert canvas to base64
      const imageData = canvas.toDataURL('image/jpeg', 0.8);
      
      // In a real implementation, you would send this to your face recognition API
      // For now, we'll simulate a successful face recognition
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate face login
      const success = await login('admin@hrmgo.com', 'password123');
      if (success) {
        setIsFaceModalOpen(false);
        history.push('/dashboard');
      }
      
    } catch (error) {
      console.error('Face capture error:', error);
      setFaceError('Face recognition failed. Please try again.');
    } finally {
      setIsFaceLoading(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsFaceModalOpen(false);
    setFaceError('');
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
          <p className="text-default-500 mt-2">Human Resource Management System</p>
        </div>

        {/* Login Card */}
        <Card className="shadow-2xl border-0 bg-background/80 backdrop-blur-md">
          <CardHeader className="pb-2 pt-6 px-6">
            <div className="text-center w-full">
              <h2 className="text-2xl font-bold text-foreground">Welcome Back</h2>
              <p className="text-default-500 mt-1">Sign in to your account</p>
            </div>
          </CardHeader>
          <CardBody className="px-6 py-4">
            <form onSubmit={handleSubmit} className="space-y-4">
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
                type="password"
                label="Password"
                placeholder="Enter your password"
                value={formData.password}
                onValueChange={(value) => handleInputChange('password', value)}
                isInvalid={!!errors.password}
                errorMessage={errors.password}
                startContent={<Icon icon="lucide:lock" className="text-default-400" />}
                variant="bordered"
                size="lg"
                className="w-full"
              />
              
              <div className="flex items-center justify-between">
                <Switch
                  isSelected={formData.rememberMe}
                  onValueChange={(value) => handleInputChange('rememberMe', value)}
                  size="sm"
                >
                  Remember me
                </Switch>
                <Button
                  variant="light"
                  size="sm"
                  className="text-primary"
                >
                  Forgot password?
                </Button>
              </div>
              
              <Button
                type="submit"
                color="primary"
                size="lg"
                className="w-full font-semibold"
                isLoading={isLoading}
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
            
            <Divider className="my-6" />
            
            {/* Face Recognition Button */}
            <Button
              color="secondary"
              variant="bordered"
              size="lg"
              className="w-full font-semibold"
              startContent={<Icon icon="lucide:scan-face" />}
              onPress={startFaceRecognition}
              isLoading={isFaceLoading}
              disabled={isFaceLoading}
            >
              {isFaceLoading ? 'Starting Camera...' : 'Sign in with Face Recognition'}
            </Button>
            
            {faceError && (
              <div className="mt-4 p-3 bg-danger/10 border border-danger/20 rounded-lg">
                <p className="text-danger text-sm">{faceError}</p>
              </div>
            )}
            
            <Divider className="my-6" />
            
            <div className="text-center">
              <p className="text-default-500 text-sm">
                Don't have an account?{' '}
                <Button
                  variant="light"
                  size="sm"
                  className="text-primary p-0 h-auto"
                  onPress={() => history.push('/register')}
                >
                  Sign up
                </Button>
              </p>
            </div>
          </CardBody>
        </Card>
        
        {/* Demo Credentials */}
        <Card className="mt-6 shadow-lg border-0 bg-warning/10">
          <CardBody className="p-4">
            <h3 className="font-semibold text-warning mb-2">Demo Credentials</h3>
            <div className="space-y-1 text-sm">
              <p><strong>Super Admin:</strong> admin@hrmgo.com / password123</p>
              <p><strong>Company Admin:</strong> ceo@hrmgo.com / password123</p>
              <p><strong>Employee:</strong> hr@hrmgo.com / password123</p>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Face Recognition Modal */}
      <Modal 
        isOpen={isFaceModalOpen} 
        onOpenChange={setIsFaceModalOpen}
        placement="center"
        size="lg"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold">Face Recognition Login</h3>
                <p className="text-sm text-default-500">Look at the camera and click capture</p>
              </ModalHeader>
              <ModalBody>
                <div className="flex flex-col items-center space-y-4">
                  <div className="relative">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="w-full max-w-md rounded-lg border-2 border-primary/20"
                    />
                    <canvas
                      ref={canvasRef}
                      className="hidden"
                    />
                    {isFaceLoading && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
                        <Spinner size="lg" color="primary" />
                      </div>
                    )}
                  </div>
                  
                  {faceError && (
                    <div className="p-3 bg-danger/10 border border-danger/20 rounded-lg w-full">
                      <p className="text-danger text-sm text-center">{faceError}</p>
                    </div>
                  )}
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={stopCamera}>
                  Cancel
                </Button>
                <Button 
                  color="primary" 
                  onPress={captureFace}
                  isLoading={isFaceLoading}
                  disabled={isFaceLoading}
                >
                  {isFaceLoading ? 'Processing...' : 'Capture & Login'}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}