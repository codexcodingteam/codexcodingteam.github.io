import { supabase } from "./supabase.js";

// Our main function
export async function signInWithGoogle() {
    const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
            redirectTo: `${window.location.origin}/profile/`,
        },
    });

    if (error) throw error;
}

// Handle Google sign-in for all buttons with data-auth-action="sign-in-with-google"
document.addEventListener("click", async (event) => {
    const googleBtn = event.target.closest('[data-auth-action="sign-in-with-google"]');

    if (!googleBtn) return;

    try {
        await signInWithGoogle();
    } catch (error) {
        window.showToast("error", error.message);
    }
});

