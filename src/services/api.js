const API_BASE_URL = (
    import.meta.env.VITE_API_BASE_URL || '/api'
).replace(/\/+$/, '');

const REQUEST_ERROR = 'No se pudo completar la solicitud.';
const RESPONSE_ERROR = 'El servidor devolvió una respuesta no válida.';

export class ApiError extends Error {
    constructor(message = REQUEST_ERROR, {
        status = null,
        issues = [],
        errors = [],
        cause
    } = {}) {
        super(message, { cause });
        this.name = 'ApiError';
        this.status = status;
        this.issues = issues;
        this.errors = errors;
    }
}

export async function api(path, {
    method = 'GET',
    body,
    signal,
    headers
} = {}) {
    const requestHeaders = new Headers(headers);
    requestHeaders.set('Accept', 'application/json');
    if (body !== undefined) {
        requestHeaders.set('Content-Type', 'application/json');
    }

    let response;
    let text;

    try {
        response = await fetch(`${API_BASE_URL}${path}`, {
            method,
            credentials: 'include',
            headers: requestHeaders,
            signal,
            ...(body !== undefined && { body: JSON.stringify(body) })
        });

        if (response.status === 204) return null;
        text = await response.text();
    } catch (error) {
        if (error.name === 'AbortError' || signal?.aborted) throw error;
        throw new ApiError('No pudimos comunicarnos con el servidor.', {
            status: response?.status ?? null,
            cause: error
        });
    }

    if (response.status === 201 && !text.trim()) return null;

    const isJson = response.headers.get('content-type')?.includes('application/json');
    if (!isJson || !text.trim()) {
        throw new ApiError(response.ok ? RESPONSE_ERROR : REQUEST_ERROR, {
            status: response.status
        });
    }

    let data;
    try {
        data = JSON.parse(text);
    } catch (cause) {
        throw new ApiError(response.ok ? RESPONSE_ERROR : REQUEST_ERROR, {
            status: response.status,
            cause
        });
    }

    if (!response.ok) {
        const message = [data?.issues?.[0]?.message, data?.errors?.[0], data?.message]
            .find(value => typeof value === 'string' && value.trim()) || REQUEST_ERROR;

        throw new ApiError(message, {
            status: response.status,
            issues: data?.issues,
            errors: data?.errors
        });
    }

    return data;
}
