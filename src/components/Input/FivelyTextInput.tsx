import {BoxShadowValue, Image, StyleSheet, Text, TextInput, View} from 'react-native';
import React, {useState} from 'react';
import {XStack, YStack} from '../layout/stacks';
import {useFivelyTheme} from '../../providers/fivelyThemeProvider';
import { emailHelperText } from '../../stores/AccountStore';

type FivelyTextInputProps = {
  invalid: boolean | null;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  placeholder: string
  onBlur?: (text: string) => void
  errorMsg: string
  onFocus?: ()=>void
};

const FivelyTextInput = (props: FivelyTextInputProps): React.JSX.Element => {
  const [isLabelHidden, setIsLabelHidden] = useState<boolean>(true);
  const {theme} = useFivelyTheme();
  const boxShadowValue: BoxShadowValue[] = [{offsetX: 0, offsetY: 1, blurRadius: 8, spreadDistance: 0, color: 'rgba(0, 0, 0, 0.05)'}]
  

  const handleLabel = () => {
    setIsLabelHidden(false);
  };

  const handleOnBlur = (text: string) => {
    if (text === '') {
      setIsLabelHidden(true);
    } else {
        props.onBlur?.(text)
    }
  };

  return (
    <YStack gap={2} alignItems='flex-start'>
    

    <View
      style={[
        styles.container,

        {borderColor: 'red', borderWidth: props.invalid ? 2.0 : undefined, backgroundColor: theme.colors.white, boxShadow: boxShadowValue, borderRadius: 4},
      ]}>
      <YStack gap={0} alignItems="flex-start" style={{width: '100%'}}>
        <Text
          style={[
            {display: isLabelHidden ? 'none' : 'flex'},
            theme.typography.helper,
          ]}>
          {props.placeholder}
        </Text>
        <XStack gap={10} alignItems="flex-end">
          <TextInput
            keyboardType={props.placeholder === 'Email' ? 'email-address' : 'default'}
            secureTextEntry={props.secureTextEntry}
            onChangeText={(text: string) => props.onChangeText(text)}
           // style={[{flexGrow: 1, height: 36}, theme.typography.descriptiveItem]}
            style={[styles.textInput, theme.typography.descriptiveItem]}
            onBlur={({nativeEvent}) => handleOnBlur(nativeEvent.text)}
            onFocus={e => {
                handleLabel()
                props.onFocus?.()
            }}
            cursorColor={theme.colors.black}
            accessibilityHint={`Enter ${props.placeholder}`}
            placeholder={isLabelHidden ? `${props.placeholder}` : ''}
           // placeholderTextColor={theme.colors.gray}
            placeholderTextColor={'red'}

          />
          {
            props.invalid !== null && (
                <View style={{width: 24, aspectRatio: 1}}>
                 {
                      props.invalid ? (
                        <Image
                        style={styles.icon}
                        source={require('../../../assets/icons/invalid-input-icon-x3.png')}
                      />
                    ) : (
                        <Image
                        style={styles.icon}
                        source={require('../../../assets/icons/valid-input-icon-x3.png')}
                      />
                    )
                 }
                </View>
            )
           
           
          }
         
        </XStack>
      </YStack>
    </View>
     {
        props.invalid && (
            <Text style={[theme.typography.helper, {color: theme.colors.error}]}>{props.errorMsg}</Text>
             
        )
     }
    </YStack>
  );
};

export default FivelyTextInput;

const styles = StyleSheet.create({
  container: {
    paddingBlockStart: 20,
    paddingInline: 20,
    paddingBlockEnd: 10,
  //  backgroundColor: 'green',
  },
  textInput: {
    flexGrow: 1,
    height: 40,
     padding: 0
  },
  icon: {
    width: 19,
    height: 16
   // aspectRatio: 1,
  },
});
