import Link from 'next/link';

function CustomNav() {
    return (
        <nav className="bg-gray-800 text-white p-4">
            <Link className="inline-block px-4 py-2 text-sm text-gray-300 focus:bg-white/5 focus:outline-hidden" href="/">Home</Link>
            <Link className="inline-block px-4 py-2 text-sm text-gray-300 focus:bg-white/5 focus:outline-hidden" href="/about">About</Link>
            <Link className="inline-block px-4 py-2 text-sm text-gray-300 focus:bg-white/5 focus:outline-hidden" href="/contact">Contact</Link>
            <Link className="inline-block px-4 py-2 text-sm text-gray-300 focus:bg-white/5 focus:outline-hidden" href="/info">Info</Link>
        </nav>
    );
}

export default CustomNav;