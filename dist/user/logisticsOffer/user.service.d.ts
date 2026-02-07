import { Model } from 'mongoose';
import { User, UserDocument } from './user.schema';
import { CreateUserDto } from './dto/create_User.dto';
export declare class UserService {
    private userModel;
    constructor(userModel: Model<UserDocument>);
    findAllUsers(): Promise<User[]>;
    findById(id: string): Promise<User>;
    updateUser(id: string, dto: CreateUserDto): Promise<UserDocument>;
    createUser(dto: CreateUserDto): Promise<User>;
}
