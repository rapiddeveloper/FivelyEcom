export interface Profile {
  firstname: string
  email: string 
  avatarURL?: string 
}

export interface User {
    id: string
    
    email: string
    
    user_metadata?: {
      avatar_url: string | null
      picture: string | null
      name: string | null
      full_name: string | null
    }
  }
  
  export interface AuthUser {
      access_token:  string
      expires_in: number,
      refresh_token: string,
      user: User
  }
  
  /**
   * represents response status code and authenticated user credentials
   */
  export interface AuthStatus {
    status: number 
    authUser: AuthUser | null
  }
  
  export interface AuthSessionId {
    sessionId: string 
    authUser: AuthUser | null
    clientSecret: string
  }
  
  