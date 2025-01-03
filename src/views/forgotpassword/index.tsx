// Generated with util/create-view.js
import React from 'react';

import {ForgotPasswordProps} from './ForgotPassword.types';
import ForgotPasswordView from './ForgotPassword.view';
import {passwordHelperText, useAccountStore} from '../../stores/AccountStore';
import {useShallow} from 'zustand/shallow';

const ForgotPassword: React.FC<ForgotPasswordProps> = props => {
  const {validatePassword} = useAccountStore(
    useShallow(store => ({
      validateEmail: store.validateEmail,
      validatePassword: store.validatePassword,
    })),
  );

  const handleSubmit = (password: string) => {};

  return (
    <ForgotPasswordView
      passwordHelperText={passwordHelperText}
      validatePassword={validatePassword}
      onSubmit={credentials => handleSubmit(credentials.password)}
    />
  );
};

export default ForgotPassword;
