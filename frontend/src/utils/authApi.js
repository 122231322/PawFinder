const API_BASE = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'
    }/api/auth`;

export async function registerUser(userData) {
    const response = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Registration failed.');
    }

    return data;
}

export async function loginUser(credentials) {
    const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Login failed.');
    }

    return data;
}
