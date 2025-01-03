// Generated with util/create-view.js
import React from 'react';

import {LoginProps} from './Login.types';
import LoginView from './Login.view';
import {useAccountStore} from '../../stores/AccountStore';
import {useShallow} from 'zustand/shallow';
import {useNavigation} from '@react-navigation/native';
import {NavigationStackScreenProps} from '../../@types/Navigation';

const Login: React.FC<LoginProps> = props => {
  const navigation =
    useNavigation<NavigationStackScreenProps<'ForgotPassword'>['navigation']>();

  const {validateEmail, validatePassword} = useAccountStore(
    useShallow(store => ({
      validateEmail: store.validateEmail,
      validatePassword: store.validatePassword,
    })),
  );

  const handleSubmit = (loginCredentials: Credentials): void => {};

  return (
    <LoginView
      onForgotPasswordClick={()=> navigation.push('ForgotPassword')}
      validatePassword={validatePassword}
      validateEmail={validateEmail}
      onSubmit={handleSubmit}
    />
  );
};

export default Login;
