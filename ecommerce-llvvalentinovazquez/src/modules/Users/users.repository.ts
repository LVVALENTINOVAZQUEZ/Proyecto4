import { User } from "./users.entity";

export class UsersRepository {
    private users: User[] = [
        {
           id: 1,
           email: 'pepe@hotmail.com',
           name: 'Pedro',
           password: 'pass!1234',
           address: 'calle falsa 123',
           phone: '555-1234',
           country: 'Mexico',
           city: 'Mexico',

        },
        {
           id:2,
           email: 'Carlos@hotmail.com',
           name: 'Carlos',
           password: 'pass!1234',
           address: 'calle falsa 555',
           phone: '555-1234',
           
        }
    ]

    findAll(): User[] {
        return this.users;
    }   
}