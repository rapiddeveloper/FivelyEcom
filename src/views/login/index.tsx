// Generated with util/create-view.js
import React from 'react';

import { LoginProps } from './Login.types';
import LoginView from './Login.view';
import { useAccountStore } from '../../stores/AccountStore';
import { useShallow } from 'zustand/shallow';

const Login: React.FC<LoginProps> = (props) => {

  const {validateEmail, validatePassword} = useAccountStore(useShallow((store)=>({
    validateEmail: store.validateEmail,
    validatePassword: store.validatePassword
  })))

  const handleSubmit = (loginCredentials: Credentials): void => {

  }

  return (
        <LoginView validatePassword={validatePassword} validateEmail={validateEmail} onSubmit={handleSubmit} />
  )
};

export default Login;
