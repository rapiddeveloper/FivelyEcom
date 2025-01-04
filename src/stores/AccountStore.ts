import {create, createStore} from 'zustand';
import authAPIService from '../services/AuthAPIService';
import {RequestError} from '../lib/network/RequestError';
import authenticationController from '../lib/authentication/AuthenticationController';
import { AccountType, UserProfile } from '../@types/UserProfile';
import appDataStorage, { PersistentStore, StorageKeys } from './PersistentStore';

interface AccountStore {
  profile: UserProfile | null
 // isSignedIn: boolean
  loginUser: (
    loginCredentials: Credentials,
    loginAbortController: AbortController,
  ) => Promise<void>;
  loadProfile: () => Promise<void>
   updateUserProfile: (profile: UserProfile)=> void
  validateCredentials: (credentials: Credentials) => boolean;
  validateEmail: (email: string) => boolean;
  validatePassword: (password: string) => boolean;
}

const emailRegex =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/;
export const emailHelperText = 'Please enter a valid email';
export const passwordHelperText =
  'Must Contain 8 Characters, One Uppercase, One Lowercase, One Number. Can contain special case Characters';

export const useAccountStore = create<AccountStore>((set, get) => ({
  profile: null,
//   isSignedIn: (()=>{
//      const {profile} = get()
//      return profile !== null
//   })(),
   
  loadProfile: async () => {
    
     const profileStr = appDataStorage.getString(StorageKeys.profile)

     if (profileStr === undefined) {
        return
     } 

     set({profile: JSON.parse(profileStr)})

     
    
  },
  loginUser: async (
    loginCredentials: Credentials,
    loginAbortController: AbortController,
  ): Promise<void> => {
    const [authUser, loginError] = await authAPIService.signInWithPassword(
      loginCredentials.email,
      loginCredentials.password,
      loginAbortController,
    );
    if (loginError) {
      throw loginError;
    }

    if (authUser === null) {
      throw RequestError.unexpected;
    }

    const [profile, profileError] = await authAPIService.getUserProfile(authenticationController)

    if (profileError) {
       throw profileError;
     }
 
     if (profile === null) {
       throw RequestError.unexpected;
     }


   try {
    await authenticationController.saveCredentials({
        email: loginCredentials.email,
        password: loginCredentials.password,
        userId: authUser.user.id,
        refreshToken: authUser.refresh_token,
        accessToken: authUser.access_token,
      });

      appDataStorage.set(StorageKeys.profile, JSON.stringify(profile))
   set({profile})

    //  get().updateUserProfile(profile)
   } catch (error) {
      // send analytics to backend instead in productionr
      throw error
   }

   
   
  },
  updateUserProfile:  (profile: UserProfile) => {
    appDataStorage.set(StorageKeys.profile, JSON.stringify(profile))
  },
  validateCredentials: (credentials: Credentials): boolean => {
    return true;
  },

  validateEmail: (email: string): boolean => {
    const isMatched = email.match(emailRegex);
    return isMatched !== null;
  },

  validatePassword: (password: string): boolean => {
    const isMatched = password.match(passwordRegex);
    return isMatched !== null;
  },
}));
