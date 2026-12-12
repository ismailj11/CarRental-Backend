export interface UserDto {
    userId: number;
    fullName: string;
    email: string;
    roleId: number;
    password?: string;
}