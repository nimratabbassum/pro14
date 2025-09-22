// src/app/page.tsx

import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-gray-100 py-12 px-6">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-800">My Blog</h1>
        <p className="mt-3 text-lg text-gray-600">
          Ye Next.js + Tailwind CSS ka 10th design hai, jisme blog layout hai.
        </p>
      </div>

      {/* Blog Layout */}
      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {/* Blog Posts */}
        <div className="md:col-span-2 space-y-8">
          {[
            { id: 1, title: "Next.js Basics", img: "flower.jpg" },
            { id: 2, title: "Tailwind CSS Tricks", img: "flower.jpg" },
            { id: 3, title: "React Best Practices", img: "flower.jpg" },
          ].map((post) => (
            <article
              key={post.id}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <img
                src={post.img}
                alt={post.title}
                className="rounded-lg mb-4"
              />
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {post.title}
              </h2>
              <p className="text-gray-600 mb-4">
                Ye ek sample blog post hai jisme {post.title} ke baare me detail likha ja sakta hai.
              </p>
              <a
                href="#"
                className="text-blue-600 font-semibold hover:underline"
              >
                Read More →
              </a>
            </article>
          ))}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold mb-3">About Me</h3>
            <p className="text-gray-600">
              Main ek web developer hoon jo Next.js aur Tailwind ke sath modern
              websites banata hoon.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold mb-3">Categories</h3>
            <ul className="space-y-2 text-blue-600">
              <li><a href="#">Web Development</a></li>
              <li><a href="#">Design</a></li>
              <li><a href="#">Tech News</a></li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Home;
