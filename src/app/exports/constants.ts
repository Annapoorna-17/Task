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
    departmentName:String
}

