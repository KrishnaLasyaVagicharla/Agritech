import {
    collection,
    getDocs,
    addDoc,
    query,
    where,
    doc,
    getDoc,
    setDoc,
    updateDoc,
    serverTimestamp
} from "firebase/firestore";
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut as firebaseSignOut
} from "firebase/auth";
import { db, auth } from "./firebase";

// Helper to convert Firestore timestamp to ISO string
const formatFirestoreData = (data: any) => {
    const formatted = { ...data };
    if (data.id) formatted.id = data.id;
    return formatted;
};

export const fetchEquipment = async () => {
    const querySnapshot = await getDocs(collection(db, "equipment"));
    const data = querySnapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
    }));
    return data;
};

export const loginUser = async (credentials: any) => {
    const { email, password } = credentials;
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const userDoc = await getDoc(doc(db, "users", userCredential.user.uid));

    if (userDoc.exists()) {
        return { ...userDoc.data(), id: userCredential.user.uid };
    } else {
        // Fallback for demo if auth exists but firestore doc doesn't
        return {
            id: userCredential.user.uid,
            email: userCredential.user.email,
            name: userCredential.user.email?.split('@')[0],
            role: 'farmer'
        };
    }
};

export const registerUser = async (userData: any) => {
    const { email, password, name, phone, role, location } = userData;
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const uid = userCredential.user.uid;

    const newUser = {
        name,
        email,
        phone,
        role,
        location,
        createdAt: serverTimestamp()
    };

    await setDoc(doc(db, "users", uid), newUser);
    return { ...newUser, id: uid };
};

export const createBooking = async (bookingData: any) => {
    const docRef = await addDoc(collection(db, "bookings"), {
        ...bookingData,
        createdAt: serverTimestamp()
    });
    return { ...bookingData, id: docRef.id };
};

export const fetchUserBookings = async (userId: string) => {
    const q = query(collection(db, "bookings"), where("farmerId", "==", userId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
    }));
};

export const logoutUser = async () => {
    await firebaseSignOut(auth);
};

// Seed function to populate initial data if needed
export const seedInitialData = async (equipmentCatalog: any[]) => {
    const equipmentCol = collection(db, "equipment");
    const snapshot = await getDocs(equipmentCol);

    if (snapshot.empty) {
        console.log("Seeding initial equipment data...");
        for (const item of equipmentCatalog) {
            const { id, ...itemData } = item;
            await setDoc(doc(db, "equipment", id), itemData);
        }
        console.log("Seeding complete!");
    }
};
