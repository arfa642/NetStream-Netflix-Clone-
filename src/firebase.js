import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { getFirestore, collection, addDoc } from "firebase/firestore";
  import { ToastContainer, toast } from 'react-toastify';
  

const firebaseConfig = {
  apiKey: "AIzaSyA3GQ-ECI1NhFflaQ2jsqWWjlk2undC3Nk",
  authDomain: "netstream-b0040.firebaseapp.com",
  projectId: "netstream-b0040",
  storageBucket: "netstream-b0040.appspot.com",   
  messagingSenderId: "1078597051713",
  appId: "1:1078597051713:web:bef56a8f7713b92430edc0",
  measurementId: "G-YF21CFDS0F"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const formatFirebaseError = (code) => {
  if (!code) return "Unknown Error";

  return code
    .split('/')[1]
    .split('-')   
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');   
};




const signUp = async (name, email, password) => {
  try {
    if (!name) {
      toast.error("⚠️ Name required");
      return;
    }
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;

    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });

    toast.success("✅ Sign Up successful");
  } catch (error) {
    console.error(error);
    toast.error(formatFirebaseError(error.code));
  }
};




const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    toast("✅ Login successful");
  } catch (error) {
    console.error(error);
    toast.error(formatFirebaseError(error.code));
  }
};

const logOut = () => {
  signOut(auth);
};

export { auth, db, login, signUp, logOut };
