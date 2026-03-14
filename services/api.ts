
export const API_URL = "https://script.google.com/macros/s/AKfycby6HGtTLZ2yQODxYdor9iK_aVNJwwNB6ZIZuCmQS9BF3uBNeVExM_FYlXpKd4qFLhBZ/exec";

export const fetchDashboardData = async () => {
    try {
        // Fetching with 'no-cors' mode might be necessary if the script doesn't handle CORS correctly,
        // but 'no-cors' prevents reading the response. 
        // We assume the script handles CORS or we use a standard GET.
        // For this demo, we'll try a standard fetch.
        const response = await fetch(`${API_URL}?action=getDashboardData`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.warn("Failed to fetch from Google Script, using mock data fallback.", error);
        return null;
    }
};

export const logAudit = async (action: string, details: any) => {
    try {
        await fetch(API_URL, {
            method: 'POST',
            mode: 'no-cors', // Fire and forget for logging
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ action: 'logAudit', event: action, details }),
        });
    } catch (error) {
        console.error("Audit log failed", error);
    }
};
