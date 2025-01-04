import * as KeyChain from 'react-native-keychain'
import { RequestError } from '../network/RequestError'
import HTTPClient from '../network/HTTPClient'
import { KeyConversionStrategy, RequestMethod } from '../network/RequestMethod'
import APIConstants from '../../constants/APIConstants'
 import { AuthUser } from '../../@types/User'
 import { AccountType } from '../../@types/UserProfile'
import { RequestConfig } from '../../@types/RequestConfig'
import { ResultType } from '../../@types/Result'
 
export interface AccessCredentials {
    // public
    email: string 
    userId: string
    // private
    accessToken: string 
    refreshToken: string
    password: string
 }

export class AuthenticationController extends HTTPClient {
    // private accessToken?: string 
    // private refreshToken?: string 
    // private email?: string 
    // private password?: string
    private _currentAccessCredentials?: AccessCredentials

    static shared = new AuthenticationController()
    static supabaseAPIKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRycXBvYml6aXlveHNnZmp2ZWxhIiwicm9sZSI6ImFub24iLCJpYXQiOjE2NTA0Nzc3NDksImV4cCI6MTk2NjA1Mzc0OX0.RXTeNvjhEbSkQ_S01QfwLHyMcbnjLa9raHvly__vcdY"
     
     
    /**
     * @throws RequestError
     * @param email 
     * @param password 
     */
    async saveCredentials(credentials: AccessCredentials) {
        
        const accessCredentialsStr = JSON.stringify(credentials)
        
        const result = await KeyChain.setGenericPassword(accessCredentialsStr, credentials.password, {storage: KeyChain.STORAGE_TYPE.AES_GCM})             
       if (result === false) throw RequestError.unexpected()
       this._currentAccessCredentials = credentials

        
    }
     
    /**
     *  
     * @returns AccessCredentials containing email, accessToken and refreshToken
     */
    async currentAccessCredentials() : Promise<AccessCredentials | null>  {
            if (this._currentAccessCredentials) {
                return this._currentAccessCredentials
            }
            
            const result = await KeyChain.getGenericPassword()
            // console.log("saved")
            // console.log(result)
            if (!result) { return null}
            
            return JSON.parse(result.username) as AccessCredentials
            
    }

    /**
     * @throws RequestError
     * @param accountType 
     */
    async clearSavedAccountCredentials(accountType: AccountType) {
        const success = await KeyChain.resetGenericPassword()
        if (!success) {
            throw RequestError.unexpected()
        }
        this._currentAccessCredentials = undefined
    
    }



    async refreshToken (): Promise<[AuthUser | null, RequestError | null]> {
        const authData = await this.currentAccessCredentials()
        if (authData === null) {return [null, RequestError.unexpected("No valid credentials found")]}

        const refreshTokenURL = new URL(`${APIConstants.supabaseAPIBaseURL}/auth/v1/token`);

           // Seatup Headers
           const headers: {[key: string]: string} = {}
           headers["apikey"] = AuthenticationController.supabaseAPIKey
          
           // Setup Params
           const params: {[key: string]: string} = {
              "grant_type": "refresh_token"
           }
         
           // Create Config
           const requestConfig: RequestConfig = {
             method: RequestMethod.POST,
             headers,
             params,
             body: JSON.stringify({
                refresh_token: authData.refreshToken
             })
           }

          const result = await this.sendRequest<AuthUser>(refreshTokenURL, requestConfig)
          if (result.type === ResultType.Success) {
            return [result.value, null]
          }  
          return [null, result.error]
    }

    async refreshTokenFromHeaders(headers: HeadersInit_): Promise<HeadersInit_ | undefined> {
        const [authUser, error] = await authenticationController.refreshToken()  
        const savedCredentials = await authenticationController.currentAccessCredentials()

        if (error) {
           return undefined
        }

        if (authUser === null || savedCredentials === null) {
          return undefined
        }

        let updatedHeaders = headers as {[key: string]: string}
         updatedHeaders["Authorization"] = `Bearer ${authUser.access_token}`
         
         try {
             // update saved credentials 
             await authenticationController.saveCredentials({...savedCredentials, accessToken: authUser.access_token, refreshToken: authUser.refresh_token})
             return updatedHeaders
         } catch (error) {
            return undefined
         }
    }
    
    
}
const authenticationController = AuthenticationController.shared
export default authenticationController