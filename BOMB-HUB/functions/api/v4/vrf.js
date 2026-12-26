export async function onRequestGet(context) {
    return Response.json({
        success: true,
        message: "Free access enabled",
        mode: "free"
    });
}
