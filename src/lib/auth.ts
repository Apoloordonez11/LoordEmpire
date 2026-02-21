import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  GithubAuthProvider, 
  signInWithPopup,
  signOut as firebaseSignOut,
  type UserCredential,
  type AuthError
} from "firebase/auth";
import { auth, db } from "./firebase";
import type { FieldValues } from "react-hook-form";
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

export const githubProvider = new GithubAuthProvider();

export async function signInWithGithub(tier?: string | null): Promise<{ user: UserCredential['user'] | null; error: AuthError | null }> {
  try {
    const result = await signInWithPopup(auth, githubProvider);
    const user = result.user;
    if (user) {
      const clientRef = doc(db, 'clients', user.uid);
      setDoc(clientRef, {
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        tier: tier || 'neophyte',
        status: 'initializing',
        createdAt: serverTimestamp()
      }, { merge: true });
    }
    return { user: result.user, error: null };
  } catch (error) {
    return { user: null, error: error as AuthError };
  }
}

export async function signInWithCredentials(data: FieldValues, tier?: string | null): Promise<{ user: UserCredential['user'] | null; error: AuthError | null }> {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
        console.log(`Created test user: ${data.email}`);
        
        const user = userCredential.user;
        const clientRef = doc(db, 'clients', user.uid);
        setDoc(clientRef, {
          email: user.email,
          tier: tier || 'neophyte',
          status: 'initializing',
          createdAt: serverTimestamp()
        }, { merge: true });
        
        return { user: userCredential.user, error: null };
    } catch (error) {
        const authError = error as AuthError;
        if (authError.code === 'auth/email-already-in-use') {
            try {
                const userCredential = await signInWithEmailAndPassword(auth, data.email, data.password);
                const user = userCredential.user;
                if (tier) {
                    const clientRef = doc(db, 'clients', user.uid);
                    setDoc(clientRef, { tier: tier }, { merge: true });
                }
                return { user: userCredential.user, error: null };
            } catch (signInError) {
                return { user: null, error: signInError as AuthError };
            }
        }
        return { user: null, error: authError };
    }
}

export async function signOut() {
  await firebaseSignOut(auth);
}
