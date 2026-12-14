export async function onRequestGet(context) {
    return Response.json({
        success: true,
        version: "5.0",
        message: "Free access enabled",
        mode: "free"
    });
}