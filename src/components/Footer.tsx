import React, { useEffect, useState } from 'react';
import { personalInfo } from '../data';
import { ArrowUp, Terminal, Eye } from 'lucide-react';
import { doc, updateDoc, setDoc, increment, onSnapshot, getDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

export default function Footer() {
  const [viewCount, setViewCount] = useState<number | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const docRef = doc(db, 'analytics', 'global');

    const handleIncrementAndSubscribe = async () => {
      try {
        const hasVisited = sessionStorage.getItem('portfolio_visited');
        if (!hasVisited) {
          try {
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
              await updateDoc(docRef, {
                views: increment(1)
              });
            } else {
              await setDoc(docRef, { views: 343 });
            }
            sessionStorage.setItem('portfolio_visited', 'true');
          } catch (err: any) {
            if (err.code === 'permission-denied') {
              handleFirestoreError(err, OperationType.WRITE, 'analytics/global');
            } else {
              console.warn('Unable to handle visitor count:', err);
            }
          }
        }
      } catch (err) {
        console.warn('Visitor counter initialization warning:', err);
      }

      // Establish real-time subscription for instant sync
      const unsubscribe = onSnapshot(docRef, (snapshot) => {
        if (snapshot.exists()) {
          setViewCount(snapshot.data().views);
        }
      }, (error) => {
        if (error.code === 'permission-denied') {
          handleFirestoreError(error, OperationType.GET, 'analytics/global');
        } else {
          console.warn('Snapshot error:', error);
        }
      });

      return unsubscribe;
    };

    let unsubscribePromise = handleIncrementAndSubscribe();

    return () => {
      unsubscribePromise.then((unsubscribe) => {
        if (typeof unsubscribe === 'function') {
          unsubscribe();
        }
      });
    };
  }, []);

  return (
    <footer className="py-12 px-6 md:px-10 bg-white border-t border-gray-200/50 relative">
      <div className="container mx-auto max-w-5xl flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Branding signature */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="flex items-center gap-2.5 font-mono text-xs text-gray-400">
            <Terminal className="w-4 h-4 text-primary" />
            <span>Crafted by {personalInfo.name} &copy; {new Date().getFullYear()}</span>
          </div>

          {/* Claymorphic Visitor Counter Badge */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F9F9F6] border border-gray-200/40 shadow-sm font-mono text-[11px] text-gray-500 skeuo-card">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <Eye className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            <span className="font-semibold text-gray-500">Views:</span>
            <span className="text-primary font-bold">
              {viewCount !== null ? viewCount.toLocaleString() : '---'}
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex items-center gap-6 text-xs text-gray-500 font-mono">
          <a href="#projects" className="hover:text-primary transition-colors cursor-pointer">Projects</a>
          <a href="#skills" className="hover:text-primary transition-colors cursor-pointer">Skills</a>
          <a href="#education" className="hover:text-primary transition-colors cursor-pointer">Education</a>
          <a href="#certifications" className="hover:text-primary transition-colors cursor-pointer">Certifications</a>
          <a href="#contact" className="hover:text-primary transition-colors cursor-pointer">Contact</a>
        </div>

        {/* Scroll back to top */}
        <button
          onClick={scrollToTop}
          id="scroll-to-top-btn"
          className="p-2 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-gray-500 hover:text-primary transition-all cursor-pointer group shadow-sm"
          title="Back to top"
        >
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform text-primary" />
        </button>
      </div>
    </footer>
  );
}


