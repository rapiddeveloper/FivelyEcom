import { AuthUser } from "./User"

 
export interface UserProfile {
    firstname: string 
    isPartner: boolean 
    businessTitle: string
    lastname: string,
    birthdate: string,
    avatarUrl: string,
    allowsMarketing: boolean
    stripeCustomerId: string
    email?: string
  }

export interface AuthUserProfile {
    profile: UserProfile 
    authUser: AuthUser | null
}

export enum AccountType {
   password 
}