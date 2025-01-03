// Generated with util/create-view.js
import React, {useEffect, useState} from 'react';
import {BoxShadowValue, Pressable, Text, View} from 'react-native';

import {ForgotPasswordViewProps} from './ForgotPassword.types';
import styles from './ForgotPassword.styles';
import {YStack} from '../../components/layout/stacks';
import FivelyTextInput from '../../components/Input/FivelyTextInput';
import {useFivelyTheme} from '../../providers/fivelyThemeProvider';

const ForgotPasswordView: React.FC<ForgotPasswordViewProps> = props => {
  const [isInvalidPassword, setIsInvalidPassword] = useState<boolean | null>(
    null,
  );

  const [draft, setDraft] = useState<Credentials>({email: '', password: ''});
  const {theme} = useFivelyTheme();
  const boxShadowValue: BoxShadowValue[] = [
    {
      offsetX: 0,
      offsetY: 4,
      blurRadius: 8,
      spreadDistance: 0,
      color: 'rgba(255, 0, 0, 0.25)',
    },
  ];

  useEffect(() => {
    if (draft.password === '') {
      setIsInvalidPassword(null);
    }
  }, [draft.password]);

  return (
    <YStack
      gap={10}
      style={[styles.container, {backgroundColor: theme.colors.background}]}
      justifyContent="flex-start">
      {/* <Text style={[theme.typography.headline, {alignSelf: 'flex-start'}]}>Login</Text> */}
      <YStack style={{paddingTop: 144, paddingBottom: 52}} gap={16}>
        <FivelyTextInput
          errorMsg={props.passwordHelperText}
          placeholder="Password"
          invalid={
            isInvalidPassword === null ? null : Boolean(isInvalidPassword)
          }
          onChangeText={(text: string) =>
            setDraft(prev => ({email: prev.email, password: text}))
          }
          secureTextEntry
          onFocus={() => {
            // reset field if  is empty
            if (draft.password === '') {
              setIsInvalidPassword(null);
            }
          }}
        />
      </YStack>
      <Pressable
        style={({pressed}) => [
          styles.button,
          {
            backgroundColor: theme.colors.sale,
            width: '100%',
            boxShadow: boxShadowValue,
          },
          pressed && styles.pressed,
        ]}
        onPress={() => {
          const isValid = props.validatePassword(draft.password);

          if (isValid) {
            props.onSubmit(draft);
          }

          setIsInvalidPassword(!isValid);
        }}>
        <Text
          style={[
            theme.typography.descriptiveItem,
            {color: theme.colors.white},
          ]}>
          SEND
        </Text>
      </Pressable>
    </YStack>
  );
};

export default ForgotPasswordView;
