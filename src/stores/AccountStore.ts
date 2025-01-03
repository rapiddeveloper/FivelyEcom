import { create, createStore } from "zustand"

interface AccountStore {
    validateCredentials: (credentials: Credentials) => boolean
    validateEmail: (email: string) => boolean
    validatePassword: (password: string) => boolean 

}

const emailRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/
export const emailHelperText = "Please enter a valid email"
export const passwordHelperText =   "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number. Can contain special case Characters"    


export const useAccountStore = create<AccountStore>((set, get)=> ({
    validateCredentials: (credentials: Credentials): boolean => {
        return true
    },

    validateEmail: (email: string):boolean => {
        const isMatched = email.match(emailRegex)
        return  isMatched !== null
     },
 
     validatePassword: (password: string):boolean => {
         const isMatched = password.match(passwordRegex)
         return isMatched !== null
      }
}))