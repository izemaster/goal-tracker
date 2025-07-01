import { Montserrat } from "next/font/google";
import type React from "react";
import { useState } from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaChevronRight, FaMinus, FaPlus, FaLinkedin, FaSearch } from "react-icons/fa";

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300','400','500','700'],
  display: 'swap',
});

const news =[
  {
    id: 1,
    title: "Global Summit 2025: World Leaders Gather for Climate Action",
    imgUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2069&auto=format&fit=crop",
    description: "International leaders convene at the Global Summit 2025 to discuss pressing climate issues and strategies for a sustainable future.",
  },
  {
    id: 2,
    title: "Tech Startup Revolutionizes Healthcare with AI-Powered Diagnostics",
    imgUrl: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=1887&auto=format&fit=crop",
    description: "Innovative technology by SanMed promises faster and more accurate medical diagnoses.",
  },
  {
    id: 3,
    title: "Stock Markets Hit Record Highs Amid Economic Optimism",
    imgUrl: "https://images.unsplash.com/photo-1599305445671-ac6c2ad9e0f3?q=80&w=1974&auto=format&fit=crop",
    description: "Investors react positively to recent economic indicators and corporate earnings.",
  },
]

const team = [
  {
    name: "Marvin Roy",
    role: "Journalist",
    imgUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    name: "Alex Morgan",
    role: "Editor",
    imgUrl: "https://images.unsplash.com/photo-1531386781132-09d4d8f4d124?q=80&w=1974&auto=format&fit=crop"
  },
  {
    name: "Emma Wilson",
    role: "Business Analyst",
    imgUrl: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=1974&auto=format&fit=crop"
  }
]

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {children}
    </div>
  );
};

const SearchInput = () => {
    return(
      <>
        <FaSearch/>
        <input type="text"></input>
      </>
    )
  }


const FeaturedNewsCard = (props : {title:string, imgUrl: string, description: string}) => {
  return (
     <section className="bg-white dark:bg-gray-900 rounded-xl shadow-md overflow-hidden border border-gray-100 dark:border-gray-800">
            <div className="relative h-full">
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2069&auto=format&fit=crop"
                alt="Featured news"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 p-8 z-20">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="px-3 py-1 bg-blue-600 text-white text-xs rounded-full">Breaking News</span>
                  <span className="text-white/80 text-sm">2 hours ago</span>
                </div>
                <h2 className="text-3xl font-bold text-white hover:text-blue-300 transition-colors cursor-pointer">
                  Global Summit 2025: World Leaders Gather for Climate Action
                </h2>
              </div>
            </div>
          </section>
  )
}

const StaffCard = (props : { name: string, role: string, imgUrl: string}) => {
    
    return (
      <div
      className={`
        bg-gray-300 dark:bg-[#302f33]
        rounded-xl shadow-lg p-4
        flex-col items-center
        hover:shadow-xl transition-shadow
        cursor-pointer
        max-w-[300px]
      `}
    >
      <div className="rounded-xl overflow-hidden mb-4">
        <img
          src={props.imgUrl}
          alt=""
          className="object-cover w-full h-auto"
        />
      </div>
      <div className="flexitems-center justify-between">
        <div>
          <h2 className="text-xl font-semibold 'text-black dark:text-white">{props.name}</h2>
          <p>{props.role}</p>
        </div>
      </div>
    </div>
    );
  }

const NewsCardLatest = (props : {title:string, imgUrl: string, description: string}) => {
    
    const [selected, setSelected] = useState(false);
    return (
      <article className={`${selected ? 'border-2 border-[#c7e0af]' : 'border-2 border-transparent'} rounded-xl my-2`}>
        <div
        onClick={() => {}}
        className={`
          inline-flex
          ${selected ? 'bg-[#c7e0af] border-4 border-black' : 'bg-gray-200 dark:bg-[#302f33] border-4 border-transparent'}
          rounded-xl shadow-lg p-4
          flex-col items-center
          hover:shadow-xl transition-shadow
          cursor-pointer
          
        `}
      >
        <div className="grid grid-cols-[3fr_9fr_1fr] gap-4 mb-2">
          <div className='w-[80px] rounded-xl overflow-hidden '>
            <img
              src={props.imgUrl}
              alt=""
              className="object-cover h-auto"
            />
          </div>
          <div className='flex flex-col justify-center w-full'>
            <h2 className={`text-xl font-semibold ${selected ? 'text-black' : 'text-black dark:text-white'}`}>{props.title}</h2>
            <span className={`${selected ? 'text-black' : 'text-black dark:text-white'}`}>{props.description}</span>
          </div>
          <div className='flex items-start mt-4 justify-end'>
            <FaChevronRight className={`${selected ? 'text-black' : 'text-black dark:text-white'}`}/>
          </div>
        </div>
        
        
      </div>
    </article>
    );
  }

const PostCard = (props : { title: string, date: string, estimated: number, imgUrl: string}) => {
  
  return (
    <div
    className={`
      bg-gray-300 dark:bg-[#302f33]
      rounded-xl shadow-lg p-4
      flex-col items-center
      hover:shadow-xl transition-shadow
      cursor-pointer
      max-w-[300px]
    `}
  >
    <div className="rounded-xl overflow-hidden mb-4">
      <img
        src={props.imgUrl}
        alt=""
        className="object-cover w-full h-auto"
      />
    </div>
    <div className="flexitems-center justify-between">
      <div>
        <h2 className="text-xl font-semibold 'text-black dark:text-white">{props.title}</h2>
      </div>
      <div className="flex flex-row justify-between">
        <span>April 10, 2025</span>
        <span>{props.estimated} min read</span>
      </div>
      <button className="mt-2 px-4 py-2 text-red-600 border border-red-600 bg-transparent rounded-3xl hover:bg-red-600 hover:text-white transition-colors">
        Read more
      </button>
    </div>
  </div>
  );
}

const PodcastCard = (props : { title: string, description: string, imgUrl: string}) => {
  
  return (
    <div
    className={`
      bg-gray-300 dark:bg-[#302f33]
      rounded-xl shadow-lg p-4
      flex-col items-center
      hover:shadow-xl transition-shadow
      cursor-pointer
      max-w-[300px]
    `}
  >
    <div className="rounded-xl overflow-hidden mb-4">
      <img
        src={props.imgUrl}
        alt=""
        className="object-cover w-full h-auto"
      />
    </div>
    <div className="flexitems-center justify-between">
      <div>
        <h2 className="text-xl font-semibold 'text-black dark:text-white">{props.title}</h2>
      </div>
      <p>{props.description}</p>
      <button className="text-black cursor-pointer transition-colors">
        Listen now
      </button>
    </div>
  </div>
  );
}
const Header = () => {
  return (
    <header className={`${montserrat.className} bg-white dark:bg-gray-900 shadow-sm sticky top-0 z-50 border-b border-gray-100 dark:border-gray-800`}>
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <SearchInput/>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a
              href="#"
              className="font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              About
            </a>
            <a
              href="#"
              className="font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Economy
            </a>
            <a
              href="#"
              className="font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Style
            </a>
            <a
              href="#"
              className="font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Art
            </a>
            <a
              href="#"
              className="font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Agency
            </a>
          </nav>
        </div>
        
      </div>
    </header>
  );
};

const MainContent = () => {
  const [email, setEmail] = useState("");
  const [subscribeSuccess, setSubscribeSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log(`Subscribing email: ${email}`);
      setSubscribeSuccess(true);
      setEmail("");
      setTimeout(() => setSubscribeSuccess(false), 3000);
    }
  };

  return (
    <main className="flex-grow container mx-auto px-4 py-8">
      <div className="w-full text-center">
        <h1 className="text-[9vh] lg:text-[13vw] font-bold whitespace-nowrap">NEWS 24</h1>
      </div>
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="col-span-2">
              <FeaturedNewsCard/>
            </div>
            <div className="col-span-1 space-y-4">
              <FeaturedNewsCard/>
              <FeaturedNewsCard/>
            </div>
          </div>
          
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="col-span-2 space-y-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Latest News</h3>
                <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
                  View All
                </a>
              </div>
              <div className="space-y-6">
                {news.map(item => (
                  <NewsCardLatest
                    key={item.id}
                    title={item.title}
                    description={item.description}
                    imgUrl={item.imgUrl || 'https://via.placeholder.com/150'}
                  />
                ))}
              </div>
            </div>
            <div>
              <section className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Trending News</h3>
                <div className="space-y-4">
                  <a
                    href="#"
                    className="flex space-x-3 hover:bg-gray-50 dark:hover:bg-gray-800 p-3 rounded-lg transition-colors"
                  >
                    <div className="w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-blue-600 dark:text-blue-400"
                      >
                        <path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2z"></path>
                        <path d="M10 9h4v6h-4z"></path>
                        <path d="M10 15h4"></path>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                        Tech Talk: The Future of AI
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">45 min • 2 days ago</p>
                    </div>
                  </a>
                  <a
                    href="#"
                    className="flex space-x-3 hover:bg-gray-50 dark:hover:bg-gray-800 p-3 rounded-lg transition-colors"
                  >
                    <div className="w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-blue-600 dark:text-blue-400"
                      >
                        <path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2z"></path>
                        <path d="M10 9h4v6h-4z"></path>
                        <path d="M10 15h4"></path>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                        Business Insights: Navigating the Market
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">30 min • 1 week ago</p>
                    </div>
                  </a>
                  <a
                    href="#"
                    className="flex space-x-3 hover:bg-gray-50 dark:hover:bg-gray-800 p-3 rounded-lg transition-colors"
                  >
                    <div className="w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-blue-600 dark:text-blue-400"
                      >
                        <path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2z"></path>
                        <path d="M10 9h4v6h-4z"></path>
                        <path d="M10 15h4"></path>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                        World Stage: Global Politics Discussion
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">60 min • 3 days ago</p>
                    </div>
                  </a>
                </div>
              </section>
            </div>
          </section>
        </div>
        <div className="space-y-8">
          <section className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Staff Writers</h3>
            <div className="space-y-4 flex flex-col sm:flex-row sm:space-x-4 sm:space-y-0 sm:space-x-4">
              <StaffCard role="Journalist" name="Marvin Roy" imgUrl="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
              <StaffCard role="Journalist" name="Marvin Roy" imgUrl="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
              <StaffCard role="Journalist" name="Marvin Roy" imgUrl="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
              <StaffCard role="Journalist" name="Marvin Roy" imgUrl="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
            </div>
          </section>
          <section className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Popular Blogs</h3>
            <div className="space-y-4 flex flex-col sm:flex-row sm:space-x-4 sm:space-y-0 sm:space-x-4">
              <PostCard title="How to build a scalable design" imgUrl="https://plus.unsplash.com/premium_photo-1672362975214-48328210ca47?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
              <PostCard title="How to build a scalable design" imgUrl="https://plus.unsplash.com/premium_photo-1672362975214-48328210ca47?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
              <PostCard title="How to build a scalable design" imgUrl="https://plus.unsplash.com/premium_photo-1672362975214-48328210ca47?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
            </div>
          </section>
          <section className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Latest Podcast</h3>
            <div className="space-y-4 flex flex-col sm:flex-row sm:space-x-4 sm:space-y-0 sm:space-x-4">
              <PodcastCard title="Social Media Power: Amplifying your blog's" description="Learn how to leverage social media platforms to increase blog traffic and engagement." imgUrl="https://plus.unsplash.com/premium_photo-1672362975214-48328210ca47?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
              <PodcastCard title="How to build a scalable design" imgUrl="https://plus.unsplash.com/premium_photo-1672362975214-48328210ca47?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
              <PodcastCard title="How to build a scalable design" imgUrl="https://plus.unsplash.com/premium_photo-1672362975214-48328210ca47?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
            </div>
          </section>
        </div>
    </main>
  );
};

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [subscribeSuccess, setSubscribeSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log(`Subscribing email: ${email}`);
      setSubscribeSuccess(true);
      setEmail("");
      setTimeout(() => setSubscribeSuccess(false), 3000);
    }
  };

  return (
    <section className="bg-[#242424] py-12 mb-8 rounded-lg shadow-lg">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Get the news in front line by subscribe our latest updates</h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white"
            required
          />
          <button
            type="submit"
            className="px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-500 transition-colors"
          >
            SUBSCRIBE NOW
          </button>
        </form>
        {subscribeSuccess && (
          <p className="mt-4 text-sm text-white/80">
            Thank you for subscribing! We'll send you the latest updates.
          </p>
        )}
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#242424] text-white pt-12 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="font-bold text-xl">NEWS 24</span>
            </div>
            <p className="text-gray-400 mb-4">
              Bringing you the latest news, insights, and trends from around the world. Trusted by millions of readers.
            </p>
           
           <h4 className="text-lg font-bold mb-4">Subscribe</h4>
            <p className="text-gray-400 mb-4">Get the latest news delivered to your inbox.</p>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 w-full focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <button className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                Join
              </button>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  World News
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Business
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Technology
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Culture
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Sports
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
            
          </div>
          <div className="flex flex-col space-x-4">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <FaFacebook size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <FaInstagram size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const NewsPortal = () => {
  return (
    <Layout>
      <Header />
      <MainContent />
      <Newsletter />
      <Footer />
    </Layout>
  );
};

export default NewsPortal;
// Zod Schema
export const Schema = {
    "commentary": "Developed a comprehensive news portal web page featuring sections for featured stories, latest news, trending topics, staff writers, popular blog posts, and the latest podcasts. The page includes a subscription form for email updates and a navigation bar with links to different content sections. The design emphasizes readability and ease of navigation, ensuring users can effortlessly access a wide range of news content.",
    "template": "nextjs-developer",
    "title": "News Portal",
    "description": "A web page providing access to various news categories, including featured stories, trending topics, staff writers, and podcast episodes, along with a subscription option for updates.",
    "additional_dependencies": [
        "react-icons"
    ],
    "has_additional_dependencies": true,
    "install_dependencies_command": "npm install react-icons",
    "port": 3000,
    "file_path": "pages/index.tsx",
    "code": "<see code above>"
}