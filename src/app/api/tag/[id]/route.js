import { query } from "@/lib/db";


export async function GET(request,{params}) {
    const {id} = await params;
    const tags = await query({
        query: "SELECT * FROM tag where id = ?",
        values: [id],
    });


    let data = JSON.stringify(tags);
    return new Response(data, {
        status: 200,
    });
}
export async function PUT(request,{params}) {
    const {id} = await params;
    const { tag_name } = await request.json();
    const updateTags = await query({
        query: "UPDATE tag SET tag_name = ? WHERE id = ?",
        values: [tag_name,  id],
    });


    const result = updateTags.affectedRows;
    let message = result ? "success" : "error";


    const tag = {
        id: id,
        tag_name: tag_name,
    };


    return new Response(JSON.stringify({
        message: message,
        status: 200,
        tag : tag
    }), { headers: { 'Content-Type': 'application/json' } });


}


export async function DELETE(request,{params}) {
    const {id} = await params;
    const deleteTag = await query({
        query: "DELETE FROM tag WHERE id = ?",
        values: [id],
    });
    const result = deleteTag.affectedRows;
    let message = "";
    if (result) {
        message = "success";
    } else {
        message = "error";
    }
    const title = {
        id: id,
    };
    return new Response(JSON.stringify({
        message: message,
        status: 200,
        Tag : tag
    }));


}
