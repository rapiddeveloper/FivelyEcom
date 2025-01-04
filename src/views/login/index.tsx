// Generated with util/create-view.js
import React, { useEffect, useRef } from 'react';

import {LoginProps} from './Login.types';
import LoginView from './Login.view';
import {useAccountStore} from '../../stores/AccountStore';
import {useShallow} from 'zustand/shallow';
import {useNavigation} from '@react-navigation/native';
import {NavigationStackScreenProps} from '../../@types/Navigation';

const Login: React.FC<LoginProps> = props => {
  const navigation =
    useNavigation<NavigationStackScreenProps<'ForgotPassword'>['navigation']>();
    const loginAbortControllerRef = useRef<AbortController>()


  const {validateEmail, validatePassword, login} = useAccountStore(
    useShallow(store => ({
      login: store.loginUser,
      validateEmail: store.validateEmail,
      validatePassword: store.validatePassword,
    })),
  );

  const handleSubmit = async (loginCredentials: Credentials): Promise<void> => {
     if (loginAbortControllerRef.current === undefined) {return}
    try {
      await login(loginCredentials, loginAbortControllerRef.current)
     // navigation.navigate('MainTabView')
    } catch (error) {
       console.log(error)
    }
  };

  useEffect(()=>{
    
    loginAbortControllerRef.current = new AbortController()
    // about login when user leaves screen
    return ()=>{
       if (loginAbortControllerRef.current) {
        loginAbortControllerRef.current.abort()
       }
    }
  }, [])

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
