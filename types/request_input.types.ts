export interface IAuthRegisterInput {
    email: string,
    name: string
}
export interface IVerifyRegisterCodeInput {
    user_code: number,
    email: string
}
export interface ICreateUserInput {
    email: string,
    gender: 'man' | 'woman',
    height: number,
    weight: number,
    purpose: 'plus' | 'minus',
    avatar: string | null
}
export interface IRefreshRequestInput {
    refresh_token: string
}

export interface IResetCodeInput {
    email: string,
    action: 'register' | 'login'
}
export interface ILoginInput {
    email: string
}