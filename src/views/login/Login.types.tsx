// Generated with util/create-view.js
export interface LoginProps {};
export interface LoginViewProps {
    onSubmit: (loginCredentials: Credentials) => void 
    validateEmail: (email: string) => boolean
    validatePassword: (password: string) => boolean
    onForgotPasswordClick: ()=>void
};
