export class AppError extends Error {
    constructor(
        public statusCode: number,
        message: string,
        public errors: string[] = []
    ) {
        super(message);
        this.name = "AppError";
    }
}