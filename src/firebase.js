import firebase from 'firebase'


const firebaseConfig = {
    apiKey: "AIzaSyBIArkhbbReDAauoafLn45b21eIutS8w8A",
    authDomain: "linkedin-clone-92123.firebaseapp.com",
    projectId: "linkedin-clone-92123",
    storageBucket: "linkedin-clone-92123.appspot.com",
    messagingSenderId: "499680904095",
    appId: "1:499680904095:web:c5b9134f76de3cadd0f3aa",
    measurementId: "G-XT75821T92"
  };
  

  const firebaseApp=firebase.initializeApp(firebaseConfig);
  const db=firebaseApp.firestore();
  const auth=firebase.auth();
  const provider= new firebase.auth.GoogleAuthProvider();
  const storage=firebase.storage();
  export {auth,provider,storage};
  export default db;