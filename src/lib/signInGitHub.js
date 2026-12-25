import { supabase } from "./supabase.js";

// Our main function
export async function signInWithGitHub() {
    const { error } = await supabase.auth.signInWithOAuth({
        provider: "github",
        options: {
            redirectTo: `${window.location.origin}/profile/`,
        },
    });

    if (error) throw error;
}

// Handle GitHub sign-in for all buttons with data-auth-action="sign-in-with-github"
document.addEventListener("click", async (event) => {
    const githubBtn = event.target.closest('[data-auth-action="sign-in-with-github"]');

    if (!githubBtn) return;

    try {
        await signInWithGitHub();
    } catch (error) {
        window.showToast("error", error.message);
    }
});

