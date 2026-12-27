import {AxiosError} from "axios";

interface ApiErrorPayload {
    message?: string;
    statusMsg?: string;
    errors?: Array<{ msg?: string }> | Record<string, string>;
}

/**
 * Extracts a user-friendly error message from Axios or unknown errors.
 */
export function parseApiError(error: unknown, fallbackMessage = "Something went wrong. Please try again."): string {
    if (error instanceof AxiosError) {
        if (!error.response) {
            return "Network error. Please check your internet connection.";
        }

        const data = error.response.data as ApiErrorPayload | undefined;
        if (data?.message) {
            return data.message;
        }
        if (Array.isArray(data?.errors) && data.errors.length > 0 && data.errors[0]?.msg) {
            return data.errors[0].msg;
        }

        switch (error.response.status) {
            case 401:
                return "Session expired. Please sign in again.";
            case 403:
                return "You do not have permission to perform this action.";
            case 404:
                return "Requested item was not found.";
            case 500:
                return "Server error. Please try again later.";
            default:
                return error.message || fallbackMessage;
        }
    }

    if (error instanceof Error && error.message) {
        return error.message;
    }

    if (typeof error === "string" && error.trim().length > 0) {
        return error;
    }

    return fallbackMessage;
}
