export function validateUser(User: any): boolean {
    const validUser =
        User.email && User.name && User.password && User.address && User.phone;

    return validUser;
}