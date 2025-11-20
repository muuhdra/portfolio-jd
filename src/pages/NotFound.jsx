import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div className="min-h-screen w-full bg-dot-grid text-gray-200 flex items-center justify-center">
            <div className="container-3xl py-8 text-center">
                <div className="mb-8">
                    <h1 className="text-9xl font-light text-blue-400">404</h1>
                    <h2 className="mt-4 text-3xl font-light">Page non trouvée</h2>
                    <p className="mt-4 text-gray-400">
                        Désolé, la page que vous recherchez n'existe pas.
                    </p>
                </div>

                <Link
                    to="/"
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-500 transition-colors"
                >
                    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                    </svg>
                    Retour à l'accueil
                </Link>
            </div>
        </div>
    );
}
