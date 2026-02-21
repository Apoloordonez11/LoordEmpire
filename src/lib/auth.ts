import { 
  signInWithEmailAndPassword, 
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
    try {
        const userCredential = await signInWithEmailAndPassword(auth, data.email, data.password);
        return { user: userCredential.user, error: null };
    } catch (error) {
        return { user: null, error: error as AuthError };
    }
}

export async function signOut() {
  await firebaseSignOut(auth);
}
