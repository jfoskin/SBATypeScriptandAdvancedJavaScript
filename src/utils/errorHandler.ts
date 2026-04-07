
export class ErrorHandling {
    theError: string

    constructor(theError: string) {
        this.theError = theError
    }

    handleError(error: string) {
        return `The Error is ${this.theError}`
    }

}