
export class ErrorHandling {
    theError: string

    constructor(theError: string) {
        this.theError = theError
    }

    handleError(theError: string) {
        return `The Error is ${this.theError}`
    }

}