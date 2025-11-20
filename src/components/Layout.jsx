import React from 'react';
import FloatingNav from '../components/FloatingNav.jsx';
import ContactModal from '../components/ContactModal.jsx';

export default function Layout({ children }) {
    return (
        <>
            {children}
            <FloatingNav />
            <ContactModal />
        </>
    );
}
