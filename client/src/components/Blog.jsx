import { ArrowRight } from "lucide-react";
import { posts } from "../data/portfolioData.js";
import { SectionTitle } from "./Visuals.jsx";

function PostArtwork({ hues, index }) {
  return (
    <svg
      viewBox="0 0 400 170"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="h-full w-full"
    >
      <defs>
        <linearGradient
          id={`post-gradient-${index}`}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop offset="0" stopColor={`hsl(${hues[0]} 70% 45%)`} />
          <stop offset="1" stopColor={`hsl(${hues[1]} 70% 18%)`} />
        </linearGradient>
      </defs>
      <rect width="400" height="170" fill={`url(#post-gradient-${index})`} />
      {Array.from({ length: 9 }, (_, k) => (
        <circle
          key={k}
          cx={40 + k * 44}
          cy={60 + Math.sin(k + index) * 40}
          r={6 + ((k * 7 + index * 3) % 14)}
          fill={`rgba(255,255,255,${0.06 + ((k + index) % 3) * 0.05})`}
        />
      ))}
      <path
        d={`M0 140 Q100 ${100 + index * 10} 200 130 T400 110 V170 H0z`}
        fill="rgba(0,0,0,.25)"
      />
    </svg>
  );
}

function PostCard({ post, index }) {
  return (
    <a
      href="#"
      className="group flex flex-col overflow-hidden rounded-portfolio border border-line bg-surface transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-line2"
    >
      <div className="relative h-[170px] overflow-hidden">
        <PostArtwork hues={post.hues} index={index} />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-[18px_20px_20px]">
        <h3 className="text-[1.08rem] font-medium leading-[1.3]">
          {post.title}
        </h3>
        <p className="line-clamp-3 text-[.88rem] text-muted">
          {post.description}
        </p>
        <div className="mt-auto flex justify-between gap-2 pt-[10px] font-mono text-[.7rem] text-faint">
          <span>
            {post.duration} · {post.date}
          </span>
          <span className="whitespace-nowrap">Read article</span>
        </div>
      </div>
    </a>
  );
}

export default function Blog() {
  return (
    <section id="blog" className="py-[clamp(70px,10vw,130px)]">
      <div className="mx-auto w-[min(100%-40px,1180px)]">
        <SectionTitle eyebrow="From the desk">
          Thoughts &amp;{" "}
          <span className="font-serif italic text-transparent bg-accent bg-clip-text">
            writings
          </span>
        </SectionTitle>
        <div className="grid grid-cols-1 gap-4 min-[901px]:grid-cols-3">
          {posts.map((post, index) => (
            <PostCard key={post.title} post={post} index={index} />
          ))}
        </div>
        <div className="mt-[54px] text-center">
          <a
            href="#"
            className="group inline-flex items-center gap-2 text-[.95rem] text-ink"
          >
            Read more posts
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
