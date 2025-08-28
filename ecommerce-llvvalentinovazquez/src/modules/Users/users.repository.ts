import { identity } from "rxjs";
import { User } from "./users.entity";

export class UsersRepository {
    // Removed duplicate findByEmail method implementation.
    private users: User[] = [
        {
           id: '1',
           email: 'pepe@hotmail.com',
           name: 'Pedro',
           password: 'pass!1234',
           address: 'calle falsa 123',
           phone: '555-1234',
           country: 'Mexico',
           city: 'Mexico',

        },
        {
           id:'2',
           email: 'Carlos@hotmail.com',
           name: 'Carlos',
           password: 'pass!1234',
           address: 'calle falsa 555',
           phone: '555-1234',
           
        }
    ]

    findAll(page: number = 1, limit: number = 5): User[] {
        const startIndex = (page - 1) * limit;
        return this.users.slice(startIndex, startIndex + limit);
    }  
    
    findOne(id: string): User | undefined {
        const userFound = this.users.find((user) => user.id == id)
        return userFound;
    }

    findByEmail(email: string): User | undefined {
        const userFound = this.users.find((user) => user.email == email)
        return userFound;
    }

    addOne(newUser: User): string {
        const newId = this.findAll().length + 1;
        newUser.id = newId.toString();
        this.users.push(newUser);
        return `Usuario #${newUser.id} creado`;
    }

    update(id: string, updatedUser: User): string {
        const index = this.users.findIndex((user) => user.id == id);
    

this.users[index].email = updatedUser.email
this.users[index].name = updatedUser.name
this.users[index].password = updatedUser.password
this.users[index].address = updatedUser.address
this.users[index].phone = updatedUser.phone
this.users[index].country = updatedUser.country
this.users[index].city = updatedUser.city
    
        return `Usuario #${index} actualizado`;
    }

delete(id: string): string {
    const index = this.users.findIndex((user) => user.id == id);
    this.users.splice(index, 1);

    return `Usuario #${id} eliminado`;
}
}
    