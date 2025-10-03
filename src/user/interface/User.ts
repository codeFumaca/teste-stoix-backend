import { role } from "generated/prisma";


export class User {
    id: number;
    roles: role[];
}