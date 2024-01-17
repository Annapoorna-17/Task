export interface Employee extends Record<string, any>{ 
    employeeId:number,
    firstName:String,
    lastName:String,
    email:String,
    password:String,
    mobileNumber:number,
    dateOfBirth:string| null,
    dateOfJoining:string | null,
    deleted:boolean,
    photo:string | null,
    role:Role,
    department:Department | null,
   
    
}
export enum Role {
    USER = 'USER',
    ADMIN = 'ADMIN'
  }
  

export interface Department{
    departmentId:number
    departmentName:String
}

export interface AuthResponse {
    name:string,
    accessToken: string;
    refreshToken: string;
  }
export interface AuthRequest{
    email:String,
    password:String
}
export interface ForgetPasswordRequest{
    email:String
}
export interface ResetPasswordRequest{
    token:String,
    password:String,
    confirmPassword:String

}  

