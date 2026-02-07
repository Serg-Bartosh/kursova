import { UserService as UserService } from './user.service';
import { User } from './user.schema';
import { CreateUserDto } from './dto/create_User.dto';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    getAllFundraiser(): Promise<User[] | null>;
    getById(id: string): Promise<User | null>;
    updateUser(id: string, updateFundraiserDto: CreateUserDto): Promise<User>;
    createUser(createUserDto: CreateUserDto): Promise<User>;
}
