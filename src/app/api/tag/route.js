import { query } from "@/lib/db";


export async function GET() {
    const tags = await query({
        query: "SELECT * FROM tag",
        values: [],
    });


    let data = JSON.stringify(tags);
    return new Response(data, {
        status: 200,
    });
}


export async function POST(request) {


    const { tag_name } = await request.json();
    const updateTags = await query({
        query: "INSERT INTO tag (tag_name) VALUES (?)",
        values: [tag_name],
    });
    const result = updateTags.affectedRows;
    let message = "";
    if (result) {
        message = "success";
    } else {
        message = "error";
    }
    const tags = {
        tag_name: tag_name,
    };
    return new Response(JSON.stringify({
        message: message,
        status: 200,
        tags: tags
    }));
}
