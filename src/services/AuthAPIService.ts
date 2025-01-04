import { RequestConfig } from "../@types/RequestConfig";
import { ResultType } from "../@types/Result";
import { AuthUser } from "../@types/User";
import { UserProfile } from "../@types/UserProfile";
 import APIConstants from "../constants/APIConstants";
import  { AuthenticationController } from "../lib/authentication/AuthenticationController";
  import { LoginError, SignupError } from "../lib/network";
import HTTPClient from "../lib/network/HTTPClient";
import { RequestError, RequestErrorKind } from "../lib/network/RequestError";
import { KeyConversionStrategy, RequestMethod } from "../lib/network/RequestMethod";
 


export class AuthAPIService extends HTTPClient {


   async signupWithPasswordAccount(email: string, password: string, profileData: UserProfile, signupAbortController: AbortController): Promise<[AuthUser | null, RequestError | null]> {
        
       // setup url
       const signupURL = new URL(`${APIConstants.supabaseAPIBaseURL}/auth/v1/signup`);
       
       // setup headers
       const headers: HeadersInit_ = {}
       headers["apikey"] = AuthenticationController.supabaseAPIKey

      
       // setup requestConfig
       const config: RequestConfig = {
         headers,
         method: RequestMethod.POST,
         body: JSON.stringify({
            email,
            password,
            data: profileData
         }),
         signal: signupAbortController.signal
       }

       // make request

       let result = await this.sendRequest<AuthUser>(signupURL, config)
       if (result.type === ResultType.Success) {
           
           return [result.value, null]
       }

       if (result.error.kind !== RequestErrorKind.Unauthorized) {
         return [null, result.error]
        
      }

      console.log('updating message')
      console.log(result.error)

      result.error.updateMessageWithValueOfKey<SignupError, 'msg'>('msg')
      
       
       return [null, result.error]
    }

    static shared = new AuthAPIService()

    async signInWithPassword(email: string, password: string,  loginAbortController: AbortController): Promise<[AuthUser | null, RequestError | null]> {
        
          const tokenURL = new URL(`${APIConstants.supabaseAPIBaseURL}/auth/v1/token`);

           // Seatup Headers
           const headers: {[key: string]: string} = {}
           headers["apikey"] = AuthenticationController.supabaseAPIKey
          
           // Setup Params
           const params: {[key: string]: string} = {
              "grant_type": "password"
           }
         
           // Create Config
           const requestConfig: RequestConfig = {
             method: RequestMethod.POST,
             headers,
             params,
             body: JSON.stringify({
                email,
                password
             }),
             keyConversionStrategy: KeyConversionStrategy.Default,
             signal: loginAbortController.signal
           }
        
             let result = await this.sendRequest<AuthUser>(tokenURL, requestConfig)

            if (result.type === ResultType.Success) {
                return [result.value, null]
            } else {
               if (result.error.kind !== RequestErrorKind.BadRequest) {
                  return [null, result.error]
                 
               }
               
              
               result.error.updateMessageWithValueOfKey<LoginError, 'msg'>('msg')
               
                return [null, result.error]
            }
            
    }

   // async getUserProfile(userId: string, apiKey: string, accessToken: string, refreshToken: string) {
      async getUserProfile(authenticationController: AuthenticationController, userId: string): Promise<[UserProfile | null, RequestError | null]> {
        // define endpoint url
        const profileURL = new URL(`${APIConstants.supabaseAPIBaseURL}/rest/v1/profile`);
        
       
        const credentials = await authenticationController.currentAccessCredentials()
        if (credentials === null) {return [null, RequestError.unexpected()]}

        // setup headers
        const headers: {[key: string]: string} = {}
        headers["apikey"] = AuthenticationController.supabaseAPIKey //apiKey
        headers["Authorization"] = `Bearer ${credentials.accessToken}` //`Bearer ${accessToken}`
        // setup param
        const params: {[key: string]: string} = {
            "select": "*",
            "id": `eq.${userId}`
         }

         const requestConfig: RequestConfig = {
            method: RequestMethod.GET,
            headers,
            params,
            onRetry: authenticationController.refreshTokenFromHeaders,
            keyConversionStrategy: KeyConversionStrategy.SnakeToCamelCase
          }

          let result = await this.sendRequest<UserProfile[]>(profileURL, requestConfig)
         
          if (result.type === ResultType.Failure) {
            return [null, result.error]
          }

          if (result.value.length === 0) {
            return [null, RequestError.unexpected("User profile not found")]
          }
          
          return [result.value[0], null]
       
    }

    async deleteUser(authenticationController: AuthenticationController): Promise<[string | null, RequestError | null]> {
      // define endpoint url
      const deleteUserURL = new URL(`${APIConstants.prettycharmURL}/.netlify/functions/deleteUserAccount`);
      
     
      const credentials = await authenticationController.currentAccessCredentials()
      if (credentials === null) {return [null, RequestError.unexpected()]}
      
      // setup headers
       const headers: {[key: string]: string} = {}
       headers["apikey"] = AuthenticationController.supabaseAPIKey  
       // setup param
     
       const requestConfig: RequestConfig = {
          headers,
          method: RequestMethod.DELETE,
          body: JSON.stringify({userId: credentials.userId}),
          onRetry: authenticationController.refreshTokenFromHeaders
        }

        let result = await this.sendRequest<string>(deleteUserURL, requestConfig)
       
        if (result.type === ResultType.Failure) {
          return [null, result.error]
        }
        
        
        return [result.value, null]
     
  }

     // async getUserProfile(userId: string, apiKey: string, accessToken: string, refreshToken: string) {
      async deleteUserProfile(authenticationController: AuthenticationController): Promise<[string | null, RequestError | null]> {
         // define endpoint url
         const profileURL = new URL(`${APIConstants.supabaseAPIBaseURL}/rest/v1/profile`);
         
        
         const credentials = await authenticationController.currentAccessCredentials()
         if (credentials === null) {return [null, RequestError.unexpected()]}
 
         // setup headers
         const headers: {[key: string]: string} = {}
         headers["apikey"] = AuthenticationController.supabaseAPIKey //apiKey
         headers["Authorization"] = `Bearer ${credentials.accessToken}` //`Bearer ${accessToken}`
         // setup param
         const params: {[key: string]: string} = {
             "select": "*",
             "id": `eq.${credentials.userId}`
          }
 
          const requestConfig: RequestConfig = {
             method: RequestMethod.DELETE,
             headers,
             params,
             onRetry: authenticationController.refreshTokenFromHeaders,
             keyConversionStrategy: KeyConversionStrategy.SnakeToCamelCase
           }
 
           let result = await this.sendRequest<string>(profileURL, requestConfig)
          
           if (result.type === ResultType.Failure) {
             return [null, result.error]
           }
 
           
           
           return [result.value, null]
        
     }

 
     async signoutPasswordAccount(authenticationController: AuthenticationController): Promise<[string | null, RequestError | null]> {
        
      const tokenURL = new URL(`${APIConstants.supabaseAPIBaseURL}/auth/v1/logout`);

      const credentials = await authenticationController.currentAccessCredentials()
      if (credentials === null) {throw [null, RequestError.unexpected()]}

       // Seatup Headers
       const headers: {[key: string]: string} = {}
       headers["apikey"] = AuthenticationController.supabaseAPIKey
       headers["Authorization"] = `Bearer ${credentials.accessToken}`
       
       // Create Config
       const requestConfig: RequestConfig = {
         method: RequestMethod.POST,
         headers,
         onRetry: authenticationController.refreshTokenFromHeaders
         
       }

       /**
        * since supabase returns no content, we return status code so that the client can customize the return type
        * in this case a string to represent no content returned
        */
       const result = await this.sendRequest<number>(tokenURL, requestConfig)
    
      //   let result = await this.sendRequest<string>(tokenURL, requestConfig, KeyConversionStrategy.Default, async (headers)=>{
      //    // update and return refresh token 
      //    console.log("refreshing auth")

      //    const [authUser, error] = await authenticationController.refreshToken()  
      //    if (error) {
      //       return undefined
      //    }

      //    if (authUser === null) {
      //      return undefined
      //    }

      //    let updatedHeaders = headers as {[key: string]: string}
      //     updatedHeaders["Authorization"] = `Bearer ${authUser.access_token}`
      //     console.log('headers')
      //     console.log(updatedHeaders)
      //     try {
      //        await authenticationController.saveCredentials({...credentials, accessToken: authUser.access_token, refreshToken: authUser.refresh_token})
      //        return updatedHeaders
      //     } catch (error) {
      //        return undefined
      //     }
         
      //  })

       console.log('logout success', result)
         
        if (result.type === ResultType.Success) {
            return ['', null]
        } else {
            return [null, result.error]
        }
        
}
}

const authAPIService = AuthAPIService.shared
export default authAPIService