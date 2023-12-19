export interface Employee{
    firstName:String,
    lastName:String,
    email:String,
    password:String,
    mobileNumber:number,
    dateOfBirth:Date,
    dateOfJoining:Date
    department:Department
    
}

export interface Department{
    departmentId:Number
    departmentName:String
}

export interface AuthResponse {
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

