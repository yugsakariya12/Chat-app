import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const topics = [
  {
    text: "JavaScript",
    img: "/javascript.png",
    desc: "Talk about all things JavaScript – from basics to frameworks",
    slug: "javascript"
  },
  {
    text: "React",
    img: "/react.png",
    desc: "Discuss React components, hooks, and best practices",
    slug: "react"
  },
 
]

const Forums = () => {
  return (
    <div className='my-[20vh]'>
      <h1 className="text-3xl font-bold text-center mt-10 mb-6 text-gray-800">Discussion Forums</h1>

      <div className="flex flex-wrap justify-center gap-6 px-6">
        {topics.map((topic, idx) => (
          <div
            key={idx}
            className="bg-white shadow-md hover:shadow-xl w-full sm:w-[45%] md:w-[30%] lg:w-[22%] p-5 rounded-xl border border-gray-200 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Image
                  src={topic.img}
                  width={40}
                  height={40}
                  alt={topic.text}
                  className="rounded-full object-contain"
                />
                <h2 className="text-xl font-semibold text-gray-800">{topic.text}</h2>
              </div>
              <p className="text-gray-600 text-sm mb-4">{topic.desc}</p>
            </div>
            <Link
              href={`/forum/${topic.slug}`}
              className="mt-auto block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-center"
            >
              Discuss Now
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Forums
