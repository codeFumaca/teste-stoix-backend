import { HttpException, HttpStatus } from "@nestjs/common"

export class testeException extends HttpException {
    constructor() {
        super('Teste Exception', HttpStatus.CONFLICT);
    }
}