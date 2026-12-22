import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS"
};

function jsonResponse(body: unknown, status = 200) {
    return new Response(JSON.stringify(body), {
        status,
        headers: {
            ...corsHeaders,
            "Content-Type": "application/json"
        }
    });
}

async function deleteUserData(supabaseAdmin: ReturnType<typeof createClient>, userId: string) {
    const { data: workspaces, error: workspaceQueryError } =
        await supabaseAdmin
            .from("workspaces")
            .select("id")
            .eq("owner_id", userId);

    if (workspaceQueryError) throw workspaceQueryError;

    const ownedWorkspaceIds = (workspaces ?? []).map(workspace => workspace.id);
    const tables = [
        "ideas",
        "projects",
        "components",
        "code_snippets",
        "schematics",
        "journal_entries"
    ];

    for (const table of tables) {
        const { error: createdRecordsError } = await supabaseAdmin
            .from(table)
            .delete()
            .eq("created_by", userId);

        if (createdRecordsError) throw createdRecordsError;

        if (ownedWorkspaceIds.length > 0) {
            const { error: workspaceRecordsError } = await supabaseAdmin
                .from(table)
                .delete()
                .in("workspace_id", ownedWorkspaceIds);

            if (workspaceRecordsError) throw workspaceRecordsError;
        }
    }

    const { error: workspaceDeleteError } = await supabaseAdmin
        .from("workspaces")
        .delete()
        .eq("owner_id", userId);

    if (workspaceDeleteError) throw workspaceDeleteError;
}

Deno.serve(async request => {
    if (request.method === "OPTIONS") {
        return new Response("ok", { headers: corsHeaders });
    }

    if (request.method !== "POST") {
        return jsonResponse({ error: "Method not allowed." }, 405);
    }

    const token = request.headers.get("Authorization")?.match(/^Bearer\s+(.+)$/i)?.[1];
    if (!token) {
        return jsonResponse({ error: "You must be signed in to delete your account." }, 401);
    }

    let body;
    try {
        body = await request.json();
    } catch {
        return jsonResponse({ error: "Invalid request body." }, 400);
    }

    if (body?.confirmation !== "DELETE") {
        return jsonResponse({ error: "Account deletion was not confirmed." }, 400);
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceRoleKey) {
        console.error("Supabase account deletion environment is not configured.");
        return jsonResponse({ error: "Account deletion is not configured." }, 500);
    }

    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
        auth: {
            autoRefreshToken: false,
            persistSession: false
        }
    });

    const { data: { user }, error: userError } =
        await supabaseAdmin.auth.getUser(token);
    if (userError || !user) {
        return jsonResponse({ error: "Your session is invalid or expired." }, 401);
    }

    try {
        await deleteUserData(supabaseAdmin, user.id);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error("Supabase user data deletion failed:", message);
        return jsonResponse({ error: "Your account data could not be removed." }, 500);
    }

    const { error: deleteError } =
        await supabaseAdmin.auth.admin.deleteUser(user.id);
    if (deleteError) {
        console.error("Supabase account deletion failed:", deleteError.message);
        return jsonResponse({ error: "Your account could not be deleted." }, 500);
    }

    return jsonResponse({ success: true });
});
