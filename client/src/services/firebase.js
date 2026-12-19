import {initializeApp} from 'firebase/app';
import {getAuth,GoogleAuthProvider,signInWithPopup} from 'firebase/auth';
const env=import.meta.env;
export async function googleIdToken(){
 if(!env.VITE_FIREBASE_API_KEY || !env.VITE_FIREBASE_AUTH_DOMAIN || !env.VITE_FIREBASE_PROJECT_ID || !env.VITE_FIREBASE_APP_ID)throw Error('Add Firebase VITE_FIREBASE_* values to client/.env first');
 const app=initializeApp({apiKey:env.VITE_FIREBASE_API_KEY,authDomain:env.VITE_FIREBASE_AUTH_DOMAIN,projectId:env.VITE_FIREBASE_PROJECT_ID,appId:env.VITE_FIREBASE_APP_ID});
 const auth=getAuth(app);
 const result=await signInWithPopup(auth,new GoogleAuthProvider());
 return result.user.getIdToken();
}
