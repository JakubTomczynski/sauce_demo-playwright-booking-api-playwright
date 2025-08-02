export interface UserLogin {
  userLogin: string;
  userPassword: string;
}

export const standardUser: UserLogin = {
  userLogin: 'standard_user',
  userPassword: 'secret_sauce',
};
export const lockedUser: UserLogin = {
  userLogin: 'locked_out_user',
  userPassword: 'secret_sauce',
};
export const problemUser: UserLogin = {
  userLogin: 'problem_user',
  userPassword: 'secret_sauce',
};
export const performanceGlitchUser: UserLogin = {
  userLogin: 'performance_glitch_user',
  userPassword: 'secret_sauce',
};
export const errorUser: UserLogin = {
  userLogin: 'error_user',
  userPassword: 'secret_sauce',
};
export const visualUser: UserLogin = {
  userLogin: 'visual_user',
  userPassword: 'secret_sauce',
};
