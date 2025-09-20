import React, { useState } from 'react';
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  Input,
  Textarea,
  Avatar,
  Divider,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Switch
} from '@heroui/react';
import { Icon } from '@iconify/react';
import { useAuth } from '../contexts/AuthContext';

export default function Profile() {
  const { user, updateProfile, changePassword } = useAuth();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isFaceModalOpen, setIsFaceModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [profileData, setProfileData] = useState({
    firstName: user?.name.split(' ')[0] || '',
    lastName: user?.name.split(' ').slice(1).join(' ') || '',
    phone: '',
    address: ''
  });
  
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleProfileUpdate = async () => {
    try {
      setIsLoading(true);
      await updateProfile(profileData);
      setIsEditModalOpen(false);
    } catch (error) {
      console.error('Profile update error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordChange = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setErrors({ confirmPassword: 'Passwords do not match' });
      return;
    }
    
    try {
      setIsLoading(true);
      await changePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      });
      setIsPasswordModalOpen(false);
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      console.error('Password change error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFaceRegistration = async () => {
    // Face registration logic would go here
    console.log('Face registration');
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Profile Settings</h1>
          <p className="text-default-500 mt-2">Manage your account information and preferences</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Information */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="shadow-lg">
            <CardHeader className="pb-2 pt-6 px-6">
              <div className="flex items-center justify-between w-full">
                <div>
                  <h3 className="text-xl font-bold text-foreground">Personal Information</h3>
                  <p className="text-sm text-default-500 mt-1">Update your personal details</p>
                </div>
                <Button
                  color="primary"
                  variant="light"
                  startContent={<Icon icon="lucide:edit" />}
                  onPress={() => setIsEditModalOpen(true)}
                >
                  Edit Profile
                </Button>
              </div>
            </CardHeader>
            <CardBody className="px-6 py-4">
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-default-600">First Name</label>
                    <p className="text-foreground mt-1">{user?.name.split(' ')[0]}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-default-600">Last Name</label>
                    <p className="text-foreground mt-1">{user?.name.split(' ').slice(1).join(' ')}</p>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-default-600">Email</label>
                  <p className="text-foreground mt-1">{user?.email}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-default-600">Role</label>
                  <p className="text-foreground mt-1 capitalize">{user?.role.replace('_', ' ')}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-default-600">Employee ID</label>
                  <p className="text-foreground mt-1">{user?.employeeId || 'N/A'}</p>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Security Settings */}
          <Card className="shadow-lg">
            <CardHeader className="pb-2 pt-6 px-6">
              <div>
                <h3 className="text-xl font-bold text-foreground">Security</h3>
                <p className="text-sm text-default-500 mt-1">Manage your security settings</p>
              </div>
            </CardHeader>
            <CardBody className="px-6 py-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-default-50 rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">Password</h4>
                    <p className="text-sm text-default-500">Last updated 3 months ago</p>
                  </div>
                  <Button
                    color="primary"
                    variant="light"
                    startContent={<Icon icon="lucide:key" />}
                    onPress={() => setIsPasswordModalOpen(true)}
                  >
                    Change Password
                  </Button>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-default-50 rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">Face Recognition</h4>
                    <p className="text-sm text-default-500">Sign in with your face</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      size="sm"
                      color="primary"
                      onValueChange={handleFaceRegistration}
                    />
                    <Button
                      color="primary"
                      variant="light"
                      size="sm"
                      startContent={<Icon icon="lucide:scan-face" />}
                      onPress={() => setIsFaceModalOpen(true)}
                    >
                      Setup
                    </Button>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Profile Sidebar */}
        <div className="space-y-6">
          {/* Profile Picture */}
          <Card className="shadow-lg">
            <CardBody className="p-6 text-center">
              <Avatar
                src={user?.avatar}
                name={user?.name}
                className="w-24 h-24 mx-auto mb-4"
                classNames={{
                  base: "w-24 h-24",
                  img: "w-24 h-24"
                }}
              />
              <h3 className="text-lg font-semibold text-foreground">{user?.name}</h3>
              <p className="text-sm text-default-500">{user?.email}</p>
              <Button
                color="primary"
                variant="light"
                size="sm"
                className="mt-4"
                startContent={<Icon icon="lucide:camera" />}
              >
                Change Photo
              </Button>
            </CardBody>
          </Card>

          {/* Quick Actions */}
          <Card className="shadow-lg">
            <CardHeader className="pb-2 pt-6 px-6">
              <h3 className="text-lg font-bold text-foreground">Quick Actions</h3>
            </CardHeader>
            <CardBody className="px-6 py-4">
              <div className="space-y-2">
                <Button
                  variant="light"
                  className="w-full justify-start"
                  startContent={<Icon icon="lucide:download" />}
                >
                  Export Data
                </Button>
                <Button
                  variant="light"
                  className="w-full justify-start"
                  startContent={<Icon icon="lucide:settings" />}
                >
                  Preferences
                </Button>
                <Button
                  variant="light"
                  className="w-full justify-start"
                  startContent={<Icon icon="lucide:help-circle" />}
                >
                  Help & Support
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <Modal isOpen={isEditModalOpen} onOpenChange={setIsEditModalOpen} placement="center">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold">Edit Profile</h3>
                <p className="text-sm text-default-500">Update your personal information</p>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-4">
                  <Input
                    label="First Name"
                    value={profileData.firstName}
                    onValueChange={(value) => setProfileData(prev => ({ ...prev, firstName: value }))}
                    variant="bordered"
                  />
                  <Input
                    label="Last Name"
                    value={profileData.lastName}
                    onValueChange={(value) => setProfileData(prev => ({ ...prev, lastName: value }))}
                    variant="bordered"
                  />
                  <Input
                    label="Phone"
                    value={profileData.phone}
                    onValueChange={(value) => setProfileData(prev => ({ ...prev, phone: value }))}
                    variant="bordered"
                  />
                  <Textarea
                    label="Address"
                    value={profileData.address}
                    onValueChange={(value) => setProfileData(prev => ({ ...prev, address: value }))}
                    variant="bordered"
                  />
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Cancel
                </Button>
                <Button 
                  color="primary" 
                  onPress={handleProfileUpdate}
                  isLoading={isLoading}
                >
                  Save Changes
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Change Password Modal */}
      <Modal isOpen={isPasswordModalOpen} onOpenChange={setIsPasswordModalOpen} placement="center">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold">Change Password</h3>
                <p className="text-sm text-default-500">Enter your current and new password</p>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-4">
                  <Input
                    type="password"
                    label="Current Password"
                    value={passwordData.currentPassword}
                    onValueChange={(value) => setPasswordData(prev => ({ ...prev, currentPassword: value }))}
                    variant="bordered"
                  />
                  <Input
                    type="password"
                    label="New Password"
                    value={passwordData.newPassword}
                    onValueChange={(value) => setPasswordData(prev => ({ ...prev, newPassword: value }))}
                    variant="bordered"
                  />
                  <Input
                    type="password"
                    label="Confirm New Password"
                    value={passwordData.confirmPassword}
                    onValueChange={(value) => setPasswordData(prev => ({ ...prev, confirmPassword: value }))}
                    variant="bordered"
                    isInvalid={!!errors.confirmPassword}
                    errorMessage={errors.confirmPassword}
                  />
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Cancel
                </Button>
                <Button 
                  color="primary" 
                  onPress={handlePasswordChange}
                  isLoading={isLoading}
                >
                  Change Password
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Face Recognition Setup Modal */}
      <Modal isOpen={isFaceModalOpen} onOpenChange={setIsFaceModalOpen} placement="center">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold">Setup Face Recognition</h3>
                <p className="text-sm text-default-500">Register your face for quick login</p>
              </ModalHeader>
              <ModalBody>
                <div className="text-center py-8">
                  <Icon icon="lucide:scan-face" className="text-6xl text-primary mx-auto mb-4" />
                  <p className="text-default-500">Face recognition setup will be available soon</p>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Close
                </Button>
                <Button color="primary" onPress={handleFaceRegistration}>
                  Setup Now
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
