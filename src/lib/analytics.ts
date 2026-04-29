import { db } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const sessionId = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

export const trackEvent = async (type: 'page_view' | 'click' | 'form_submit', metadata: any = {}) => {
  try {
    await addDoc(collection(db, 'analytics'), {
      type,
      path: window.location.pathname,
      sessionId,
      userAgent: navigator.userAgent,
      referrer: document.referrer,
      timestamp: serverTimestamp(),
      metadata
    });
  } catch (error) {
    console.warn("Analytics tracking failed:", error);
  }
};

export const useAnalytics = () => {
  return { trackEvent };
};
