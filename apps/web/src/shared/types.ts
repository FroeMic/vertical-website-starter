export type User = {
  id: string
  email: string
  name: string
}

export type AuthMeResponse = {
  user: User
}

export type AuthSignInResponse = {
  user: User
}
