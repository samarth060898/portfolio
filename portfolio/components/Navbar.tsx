export default function Navbar() {
return (
<nav className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
<div className="max-w-6xl mx-auto px-4 flex justify-between items-center h-16">
<a href="#home" className="text-xl font-bold text-indigo-600">Samarth.dev</a>
<div className="flex space-x-4 md:space-x-6 text-sm md:text-base">
<a href="#home">Home</a>
<a href="#about">About</a>
<a href="#skills">Skills</a>
<a href="#projects">Projects</a>
<a href="#contact">Contact</a>
</div>
</div>
</nav>
);
}


