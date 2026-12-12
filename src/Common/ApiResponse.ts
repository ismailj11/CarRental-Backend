export class ApiResponse<T> {
    success: boolean = true;
    data: T | null = null;
    errorMessage: string = "";
    reasonPhrase: string = "";
    errors: string[] = [];

    constructor(data?: T) {
        this.data = data ?? null;
    }
}