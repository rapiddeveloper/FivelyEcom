// Generated with util/create-view.js
import React, { useEffect, useState } from 'react';
import {BoxShadowValue, Button, Image, Pressable, Text, TextInput, View} from 'react-native';

import {LoginViewProps} from './Login.types';
import styles from './Login.styles';
import {XStack, YStack} from '../../components/layout/stacks';
import FivelyTextInput from '../../components/Input/FivelyTextInput';
import { useFivelyTheme } from '../../providers/fivelyThemeProvider';
import { emailHelperText, passwordHelperText } from '../../stores/AccountStore';
import FivelyButton from '../../components/Input/FivelyButton';

const LoginView: React.FC<LoginViewProps> = props => {

  const {theme} = useFivelyTheme()
  const [isInvalidEmail, setIsInvalidEmail] = useState<boolean | null>(null)
  const [isInvalidPassword, setIsInvalidPassword] = useState<boolean | null>(null)

  const [draft, setDraft] = useState<Credentials>({email: "", password: ""})


  const boxShadowValue: BoxShadowValue[] = [{offsetX: 0, offsetY: 4, blurRadius: 8, spreadDistance: 0, color: 'rgba(255, 0, 0, 0.25)'}]

  useEffect(()=>{

    if (draft.email === '') {
      setIsInvalidEmail(null)
    }
   
    
  }, [draft.email])

  useEffect(()=>{

    
    if (draft.password === '') {
      setIsInvalidPassword(null)
    }
    
  }, [draft.password])
  
  return (
    <YStack gap={10} style={[styles.container, {backgroundColor: theme.colors.background}]} justifyContent='flex-start'>
      {/* <Text style={[theme.typography.headline, {alignSelf: 'flex-start'}]}>Login</Text> */}
      <YStack style={{paddingTop: 144, paddingBottom: 52}} gap={16}>
        <FivelyTextInput
          errorMsg={emailHelperText}
          placeholder="Email" 
          invalid={isInvalidEmail === null ? null : Boolean(isInvalidEmail)}
          onChangeText={(text: string) => {
              setDraft({email: text, password: draft.password})
          }}
          onBlur={(text)=>{
             const isValid = props.validateEmail(draft.email)
             setIsInvalidEmail(!isValid)
          }}
          onFocus={()=>{
            // reset field if email is empty
            if (draft.email === '') {
              setIsInvalidEmail(null)
            }
          }}
        />
        <FivelyTextInput
          errorMsg={passwordHelperText}
          placeholder="Password" 
          invalid={isInvalidPassword === null ? null : Boolean(isInvalidPassword)}
          onChangeText={(text: string) => setDraft((prev)=>({email: prev.email, password: text}))}
          secureTextEntry
          onFocus={()=>{
            // reset field if  is empty
            if (draft.password === '') {
              setIsInvalidPassword(null)
            }
          }}
        />
        
        <Pressable onPress={()=>props.onForgotPasswordClick()} style={({pressed})=>{
          return ({
            alignSelf: 'flex-end',
            backgroundColor: pressed ? 'rgb(210, 230, 255)' : 'white'
          })
        }}>
        <XStack  gap={4}>
          <Text>Forgot Password?</Text>
          <Image
            style={{width: 24, height: 24}}
            source={require('../../../assets/icons/round-arrow-right-icon.png')}
          />
        </XStack>
        </Pressable>
       
      </YStack>
       <FivelyButton style={{width: "100%", boxShadow: boxShadowValue}} action={()=>{
           const isValid = props.validatePassword(draft.password)
           const isEmailValid = props.validateEmail(draft.email)
  
            if (isValid && isEmailValid) {
             props.onSubmit(draft)
            } 
            
           setIsInvalidEmail(!isEmailValid)
           setIsInvalidPassword(!isValid)
       }}>
           <Text style={[theme.typography.descriptiveItem, {color: theme.colors.white}]}>LOGIN</Text>
       </FivelyButton>
       {/* <Pressable  style={({ pressed }) => [styles.button, {backgroundColor: theme.colors.sale, width: "100%", boxShadow: boxShadowValue}, pressed && styles.pressed]} onPress={() => {
         const isValid = props.validatePassword(draft.password)
         const isEmailValid = props.validateEmail(draft.email)

          if (isValid && isEmailValid) {
           props.onSubmit(draft)
          } 
          
         setIsInvalidEmail(!isEmailValid)
         setIsInvalidPassword(!isValid)
         
       }}>
            <Text style={[theme.typography.descriptiveItem, {color: theme.colors.white}]}>LOGIN</Text>
        </Pressable> */}
     </YStack>
  );
};

export default LoginView;
