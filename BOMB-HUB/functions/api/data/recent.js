
const SOURCE_URL = "https://raw.banana-hub.xyz/api/data/recent";

export async function onRequestGet() {
    try {
        // Fetch dữ liệu mới mỗi request
        const response = await fetch(SOURCE_URL, {
            method: "GET",
            headers: {
                "Accept": "application/json",
                "Cache-Control": "no-cache"
            },
            cache: "no-store"
        });

        if (!response.ok) {
            return Response.json({
                success: false,
                error: "Upstream API error",
                status: response.status
            }, { status: 502 });
        }

        const data = await response.json();

        return Response.json(data, {
            headers: {
                "Cache-Control": "no-store, no-cache, must-revalidate",
                "Pragma": "no-cache"
            }
        });

    } catch (error) {
        return Response.json({
            success: false,
            error: "Failed to fetch JSON",
            message: error.message
        }, { status: 502 });
    }
}
