"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorHandling = void 0;
class ErrorHandling {
    theError;
    constructor(theError) {
        this.theError = theError;
    }
    handleError(error) {
        return `The Error is ${this.theError}`;
    }
}
exports.ErrorHandling = ErrorHandling;
//# sourceMappingURL=errorHandler.js.map