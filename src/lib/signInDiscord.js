import { supabase } from "./supabase.js";

// Our main function
export async function signInWithDiscord() {
    const { error } = await supabase.auth.signInWithOAuth({
        provider: "discord",
        options: {
            redirectTo: `${window.location.origin}/profile/`,
        },
    });

    if (error) throw error;
}

// Handle Discord sign-in for all buttons with data-auth-action="sign-in-with-discord"
document.addEventListener("click", async (event) => {
    const discordBtn = event.target.closest('[data-auth-action="sign-in-with-discord"]');

    if (!discordBtn) return;

    try {
        await signInWithDiscord();
    } catch (error) {
        window.showToast("error", error.message);
    }
});

