import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { initializeApp } from 'firebase/app'
import App from './App.jsx'
import '../draft-1/css/styles.css'

const firebaseConfig = {
  apiKey: "AIzaSyBRjalWa3KBqfNbYUz0lBCCYfZq1lIIuqU",
  authDomain: "daymark-draft2.firebaseapp.com",
  databaseURL: "https://daymark-draft2-default-rtdb.firebaseio.com",
  projectId: "daymark-draft2",
  storageBucket: "daymark-draft2.firebasestorage.app",
  messagingSenderId: "168006332231",
  appId: "1:168006332231:web:46be7e8beb90b97a5aa662"
};

initializeApp(firebaseConfig);

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
