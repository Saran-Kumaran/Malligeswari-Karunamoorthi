
import { Booking, Service, User, Message } from '../types';
import { SERVICES } from '../constants';
import { generateSacredEmail } from './gemini';
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  getDoc, 
  setDoc,
  query,
  where 
} from 'firebase/firestore';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from 'firebase/auth';
import { auth, db } from '../firebaseConfig';

const USERS_COLLECTION = 'users';
const BOOKINGS_COLLECTION = 'bookings';
const MESSAGES_COLLECTION = 'messages';

export const mockApi = {
  // --- SERVICE DATA ---
  getServices: async (): Promise<Service[]> => {
    return SERVICES;
  },

  getServiceById: async (id: string): Promise<Service | undefined> => {
    return SERVICES.find(s => s.id === id);
  },

  // --- AUTHENTICATION & USER DB ---
  
  register: async (name: string, email: string, password: string): Promise<User> => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;

      const newUser: User = {
        id: uid,
        name,
        email,
        password: '***',
        createdAt: new Date().toISOString()
      };

      await setDoc(doc(db, USERS_COLLECTION, uid), newUser);
      return newUser;
    } catch (error: any) {
      if (error.code === 'auth/email-already-in-use') {
        throw new Error("This Cosmic Identity (Email) is already registered.");
      }
      throw new Error(error.message);
    }
  },

  login: async (email: string, password: string): Promise<User> => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;
      const userDocRef = doc(db, USERS_COLLECTION, uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        return userDoc.data() as User;
      } else {
        return {
          id: uid,
          email: email,
          name: 'Cosmic Traveler',
          password: '***',
          createdAt: new Date().toISOString()
        };
      }
    } catch (error: any) {
      throw new Error("Invalid Cosmic Credentials.");
    }
  },

  // --- BOOKING DB ---

  getBookings: async (): Promise<Booking[]> => {
    const querySnapshot = await getDocs(collection(db, BOOKINGS_COLLECTION));
    return querySnapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data() 
    } as Booking));
  },

  getUserBookings: async (email: string): Promise<Booking[]> => {
    const bookingsRef = collection(db, BOOKINGS_COLLECTION);
    const q = query(bookingsRef, where("clientEmail", "==", email));
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data() 
    } as Booking));
  },

  getBookedSlots: async (date: string): Promise<string[]> => {
    const bookingsRef = collection(db, BOOKINGS_COLLECTION);
    const q = query(bookingsRef, where("date", "==", date));
    
    const querySnapshot = await getDocs(q);
    const slots: string[] = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data() as Booking;
      if (data.status !== 'cancelled') {
        slots.push(data.timeSlot);
      }
    });
    
    return slots;
  },

  createBooking: async (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>): Promise<Booking> => {
    const newBooking = {
      ...bookingData,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    const docRef = await addDoc(collection(db, BOOKINGS_COLLECTION), newBooking);
    const fullBooking = { ...newBooking, id: docRef.id } as Booking;

    const serviceTitle = SERVICES.find(s => s.id === fullBooking.serviceId)?.title || 'Healing Modality';
    
    generateSacredEmail('new_booking', {
      clientName: fullBooking.clientName,
      serviceTitle,
      date: `${fullBooking.date} at ${fullBooking.timeSlot}`
    });

    generateSacredEmail('client_confirmation', {
      clientName: fullBooking.clientName,
      serviceTitle,
      date: fullBooking.date,
      time: fullBooking.timeSlot,
      id: fullBooking.id
    });
    
    return fullBooking;
  },

  deleteBooking: async (id: string): Promise<void> => {
    const docRef = doc(db, BOOKINGS_COLLECTION, id);
    let bookingData: Booking | null = null;

    try {
      // 1. Fetch data for email (optional)
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        bookingData = docSnap.data() as Booking;
      }

      // 2. Perform Delete
      await deleteDoc(docRef);

      // 3. Send Email (Fire and forget, do not block)
      if (bookingData) {
        const serviceTitle = SERVICES.find(s => s.id === bookingData!.serviceId)?.title || 'Modality';
        generateSacredEmail('deletion', {
          clientName: bookingData.clientName,
          serviceTitle,
          date: bookingData.date
        }).catch(e => console.error("Email generation failed but booking deleted", e));
      }
    } catch (error) {
      console.error("Delete operation failed", error);
      throw error;
    }
  },

  updateBookingStatus: async (id: string, status: Booking['status']): Promise<void> => {
    const docRef = doc(db, BOOKINGS_COLLECTION, id);
    await updateDoc(docRef, { status: status });
    
    // Optional: Fetch updated doc to send email
    try {
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
          const booking = docSnap.data() as Booking;
          const serviceTitle = SERVICES.find(s => s.id === booking.serviceId)?.title || 'Healing Session';
          generateSacredEmail('status_update', {
              clientName: booking.clientName,
              serviceTitle,
              newStatus: status,
              date: booking.date
          }).catch(e => console.error("Email failed", e));
      }
    } catch (e) {
      console.warn("Could not fetch doc for status email", e);
    }
  },

  // --- MESSAGES / FEEDBACK DB ---

  createMessage: async (name: string, email: string, queryText: string): Promise<void> => {
    const newMessage = {
      userName: name,
      userEmail: email,
      query: queryText,
      isReplied: false,
      createdAt: new Date().toISOString()
    };
    await addDoc(collection(db, MESSAGES_COLLECTION), newMessage);
  },

  getAllMessages: async (): Promise<Message[]> => {
    const querySnapshot = await getDocs(collection(db, MESSAGES_COLLECTION));
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Message));
  },

  getUserMessages: async (email: string): Promise<Message[]> => {
    const msgsRef = collection(db, MESSAGES_COLLECTION);
    const q = query(msgsRef, where("userEmail", "==", email));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Message));
  },

  replyToMessage: async (id: string, replyText: string): Promise<void> => {
    const docRef = doc(db, MESSAGES_COLLECTION, id);
    await updateDoc(docRef, {
      adminReply: replyText,
      isReplied: true
    });
  },

  updateMessageSatisfaction: async (id: string, satisfaction: 'satisfied' | 'unsatisfied'): Promise<void> => {
    const docRef = doc(db, MESSAGES_COLLECTION, id);
    await updateDoc(docRef, {
      satisfaction: satisfaction
    });
  }
};
