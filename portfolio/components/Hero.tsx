export default function Hero() {
return (
<section id="home" className="bg-gradient-to-r from-indigo-50 to-blue-50 py-20 px-4 text-center">
<div className="max-w-4xl mx-auto">
<img
src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
alt="PATIL SAMARTH"
className="w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-white shadow-md"
/>
<h1 className="text-4xl font-extrabold text-slate-900 mb-2">
Hi, I'm <span className="text-indigo-600">PATIL SAMARTH</span>
</h1>
<h2 className="text-xl font-semibold text-indigo-500 mb-4">
Frontend Engineer & Web Developer
</h2>
<p className="text-slate-600 max-w-xl mx-auto mb-8">
I build simple, fast, and beautiful websites using React, Next.js, and Tailwind CSS.
</p>
<div className="flex justify-center gap-4">
<a href="#projects" className="bg-indigo-600 text-white px-6 py-3 rounded-lg">View Projects</a>
<a href="#contact" className="bg-white text-slate-700 px-6 py-3 rounded-lg border">Contact Me</a>
</div>
</div>
</section>
);
}
