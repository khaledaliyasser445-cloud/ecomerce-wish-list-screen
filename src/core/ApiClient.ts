import axios, {AxiosError, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig} from "axios";
import {tokenStorage} from "@/core/TokenStorage.ts";

export const apiClient = axios.create({
    baseURL: 'https://ecommerce.routemisr.com/api/',
    headers: {
        "Content-Type": "application/json",
    }
});


interface LogSection {
    label: string;
    content?: string | null;
}

const formatJson = (data: unknown): string => {
    if (data === undefined || data === null) return '';

    if (typeof data === 'string') {
        try {
            return JSON.stringify(JSON.parse(data), null, 2);
        } catch {
            return data;
        }
    }

    try {
        return JSON.stringify(data, null, 2);
    } catch {
        return String(data);
    }
};

const printBox = (title: string, sections: LogSection[], lineWidth = 80): void => {
    const paddingLength = Math.max(0, lineWidth - title.length - 5);
    const topBorder = `╔╣ ${title} ${'═'.repeat(paddingLength)}`;
    const bottomBorder = `╚${'═'.repeat(lineWidth - 1)}`;

    const lines: string[] = [topBorder];

    sections.forEach(({ label, content }) => {
        if (!content) return;

        lines.push(`╟ ${label}`);
        content.split('\n').forEach((line) => lines.push(`║  ${line}`));
    });

    lines.push(bottomBorder);
    console.log(lines.join('\n'));
};

export const attachPrettyLogger = (apiClient: AxiosInstance): void => {
    // Request Interceptor
    apiClient.interceptors.request.use(
        async (config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> => {
            const method = (config.method ?? 'GET').toUpperCase();
            const url = `${config.baseURL ?? ''}${config.url ?? ''}`;

            const token = await tokenStorage.get()
            if(token){
                // config.headers.Authorization = `Bearer ${token}`;
                config.headers.token = `${token}`;
            }

            printBox(`Request ║ ${method}`, [
                { label: 'URI', content: url },
                { label: 'Query Parameters', content: config.params ? formatJson(config.params) : null },
                { label: 'Headers', content: formatJson(config.headers) },
                { label: 'Body', content: formatJson(config.data) },
            ]);

            return config;
        },
        (error: AxiosError) => Promise.reject(error)
    );

    // Response Interceptor
    apiClient.interceptors.response.use(
        (response: AxiosResponse): AxiosResponse => {
            const { status, statusText, config, data } = response;
            const method = (config.method ?? 'GET').toUpperCase();
            const url = `${config.baseURL ?? ''}${config.url ?? ''}`;

            printBox(`Response ║ ${method} ║ Status: ${status} ${statusText ?? ''}`.trim(), [
                { label: 'URI', content: url },
                { label: 'Body', content: formatJson(data) },
            ]);

            return response;
        },
        (error: AxiosError) => {
            const { config, response, message } = error;
            const method = (config?.method ?? 'UNKNOWN').toUpperCase();
            const url = `${config?.baseURL ?? ''}${config?.url ?? ''}`;
            const status = response
                ? `Status: ${response.status} ${response.statusText ?? ''}`
                : 'Network Error';

            printBox(`DioError ║ ${method} ║ ${status}`.trim(), [
                { label: 'URI', content: url },
                { label: 'Message', content: message },
                { label: 'Response Body', content: response?.data ? formatJson(response.data) : null },
            ]);

            return Promise.reject(error);
        }
    );
};

attachPrettyLogger(apiClient);
//
// {
//     "message": "success",
//     "user": {
//     "name": "Ahmed Nabil",
//         "email": "ahmedc19@gmail.com",
//         "role": "user"
// },
//     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhOTA3NDRiZmMzM2Q4MDAxMjQ5ZDQ5MyIsIm5hbWUiOiJBaG1lZCBOYWJpbCIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzk3MTkyMjEwLCJleHAiOjE4MDQ5NjgyMTB9.VPQ2RANqIAClGEadO48G685Ie0hIOjAH0-DWrmqtjE4",
//     "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhOTA3NDRiZmMzM2Q4MDAxMjQ5ZDQ5MyIsIm5hbWUiOiJBaG1lZCBOYWJpbCIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzk3MTkyMjEwLCJleHAiOjE4MDQ5NjgyMTB9.VPQ2RANqIAClGEadO48G685Ie0hIOjAH0-DWrmqtjE4"
// }
