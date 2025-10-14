import { auth } from "../firebase/firebase.init";
import { AuthContext } from "./AuthContext";
import {
  signInWithPopup,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
} from "firebase/auth";

const AuthProvider = ({ children }) => {
  //sign in with google
  const provider = new GoogleAuthProvider();

  const signInWithGoogle = () => {
    return signInWithPopup(auth, provider);
  };

  //sign in with email and password

  const createRegister = (email, passward) => {
    return createUserWithEmailAndPassword(auth, email, passward);
  };

  const userInfo = {
    signInWithGoogle,
    createRegister,
  };
  return <AuthContext value={userInfo}>{children}</AuthContext>;
};

export default AuthProvider;
