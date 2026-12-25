import { supabase } from "./supabase.js";

// =================================================
// LEGEND
//
// data-auth="signed-in"	                  Authenticated users only
// data-auth="signed-out"	                  Unauthenticated users only
// data-auth-email	                        Displays user email
// data-auth-action="sign-in-with-google"   Google sign-in action
// data-auth-action="sign-out"              Sign-out action
// =================================================

// =================================================
// For sign in functions, see sibling files for different providers
// =================================================

// =================================================
// Sign out functionality
// =================================================
export async function signOut() {
    const { error } = await supabase.auth.signOut();

    if (error) throw error;

    window.location.href = '/sign-in/';
}

// Handle sign out for all buttons with data-auth-action="sign-out"
document.addEventListener("click", async (event) => {
    const signOutBtn = event.target.closest('[data-auth-action="sign-out"]');

    if (!signOutBtn) return;

    try {
        await signOut();
        window.showToast("success", "Successfully signed out!");
    } catch (error) {
        window.showToast("error", error.message);
    }
});

// =================================================
// Utility function to fetch user data
// =================================================
export async function getUser() {
    const { data, error } = await supabase.auth.getUser();

    if (error) throw error;

    return data.user;
}

// =================================================
// System to toggle visibility for elements based on auth state
// =================================================

export function updateUI(user) {
    const signedInElements = document.querySelectorAll(
        '[data-auth="signed-in"]'
    );
    const signedOutElements = document.querySelectorAll(
        '[data-auth="signed-out"]'
    );
    if (user) {
        // User is logged in
        signedInElements.forEach((el) => (el.hidden = false));
        signedOutElements.forEach((el) => (el.hidden = true));
    } else {
        // User is logged out
        signedInElements.forEach((el) => (el.hidden = true));
        signedOutElements.forEach((el) => (el.hidden = false));
    }

    document.querySelectorAll("[data-auth-email]")?.forEach((element) => {
        element.textContent = user?.email ?? "";
    });
}

// Listen for authentication changes (automatically fires on initial page load too)
supabase.auth.onAuthStateChange((_event, session) => {
    updateUI(session?.user);
});
