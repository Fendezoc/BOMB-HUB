function freeResponse() {
    return Response.json({
        success: true,
        message: "Free access enabled",
        mode: "free"
    });
}

export async function onRequestGet(context) {
    return freeResponse();
}

export async function onRequestPost(context) {
    return freeResponse();
}

export async function onRequestOptions(context) {
    return new Response(null, {
        status: 204,
        headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type"
        }
    });
}
