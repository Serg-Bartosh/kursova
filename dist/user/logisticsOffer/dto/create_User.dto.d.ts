export declare class CreateUserDto {
    username: string;
    email: string;
    password: string;
    description?: string;
    age?: number;
    district: string;
    role: 'admin' | 'volunteer' | 'beneficiary';
}
