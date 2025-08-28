import { Injectable } from "@nestjs/common";

@Injectable()
export class AuthService {

    getAuth() {
        return 'Se llamó al endpoint auth';
    }
}