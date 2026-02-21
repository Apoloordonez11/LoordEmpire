import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  GithubAuthProvider, 
  signInWithPopup,
  signOut as firebaseSignOut,
  type UserCredential,
  type AuthError
} from "firebase/auth";
import { auth } from "./firebase";
import type { FieldValues } from "react-hook-form";

export const githubProvider = new GithubAuthProvider();

export async function signInWithGithub(): Promise<{ user: UserCredential['user'] | null; error: AuthError | null }> {
  try {
    const result = await signInWithPopup(auth, githubProvider);
    return { user: result.user, error: null };
  } catch (error) {
    return { user: null, error: error as AuthError };
  }
}

export async function signInWithCredentials(data: FieldValues): Promise<{ user: UserCredential['user'] | null; error: AuthError | null }> {
    // For testing: try to create a user. If they already exist, sign them in.
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
        console.log(`Created test user: ${data.email}`);
        return { user: userCredential.user, error: null };
    } catch (error) {
        const authError = error as AuthError;
        if (authError.code === 'auth/email-already-in-use') {
            // User already exists, so try to sign them in.
            try {
                const userCredential = await signInWithEmailAndPassword(auth, data.email, data.password);
                return { user: userCredential.user, error: null };
            } catch (signInError) {
                return { user: null, error: signInError as AuthError };
            }
        }
        // For other errors (e.g., weak password), return the creation error.
        return { user: null, error: authError };
    }
}

export async function signOut() {
  await firebaseSignOut(auth);
}
