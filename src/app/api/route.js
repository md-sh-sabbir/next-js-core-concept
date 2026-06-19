export const feedback = [
    {
        id: 1,
        message: "খাবার খুব মজা ছিলো"
    },
    {
        id: 2,
        message: "ওয়েটার দের ব্যবহার আরো করা যায়"
    }
]

export async function GET(request){

    return Response.json({
        status: 200,
        message: "Yahoo. API created"
    })
}