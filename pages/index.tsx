import { Montserrat } from "next/font/google";
import type React from "react";
import { useEffect, useState } from "react";
import {FaSearch, FaArrowRight, FaFacebook, FaInstagram, FaLinkedin, FaBars, FaTimes} from "react-icons/fa";

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300','400','500','700'],
  display: 'swap',
});

type FilterContentFn = <T>(
  items: T[],
  fields: (keyof {
    [K in keyof T as T[K] extends string ? K : never]: T[K];
  })[]
) => T[];

interface ToastProps {
  message: string;
  onClose: () => void;
  duration?: number;
}
interface NewsItem {
  id: number;
  title: string;
  imgUrl: string;
  description: string;
  content: string,
  category: string;
  date: string;
  featured: boolean;
  tagColor?: string;
}

interface TrendingNewsItem {
  id: number;
  title: string;
  description?: string;
  content: string,
  imgUrl?: string;
  date: string;
  writer: string;
}

interface TeamMember {
  name: string;
  role: string;
  imgUrl: string;
  bio: string;
}

interface BlogPost {
  id: number;
  title: string;
  imgUrl: string;
  content: string,
  date: string;
  estimated: number;
}

interface Podcast {
  id: number;
  title: string;
  description: string;
  imgUrl: string;
  audioUrl: string;
}

const Toast = ({ message, onClose, duration = 3000 }: ToastProps) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-gray-800 dark:bg-gray-500 font-medium text-white px-4 py-4 rounded-lg shadow-lg animate-fadeIn">
        {message}
      </div>
    </div>
  );
};

const news :NewsItem[]=[
  {
    id: 1,
    title: "Global Summit 2025: World Leaders Gather for Climate Action",
    imgUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2069&auto=format&fit=crop",
    content: "World leaders from over 100 nations convened this week at the Global Summit 2025 to address one of humanity\'s most pressing challenges: climate change. Held in Geneva, the summit fostered high-stakes discussions on global emissions reduction, renewable energy investment, and environmental justice. With a renewed sense of urgency, delegates unveiled a historic framework for international cooperation, committing to accelerated climate goals and equitable resource transition. The event marked a pivotal moment of unity and determination as countries pledged to act decisively in the face of a rapidly warming planet.",
    description: "International leaders convene at the Global Summit 2025 to discuss pressing climate issues and strategies for a sustainable future.",
    category: 'World News',
    date: 'April 24, 2025',
    featured: false,
  },
  {
    id: 2,
    title: "Tech Startup Revolutionizes Healthcare with AI-Powered Diagnostics",
    imgUrl: "https://images.unsplash.com/photo-1548092372-0d1bd40894a3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Innovative technology by SanMed promises faster and more accurate medical diagnoses.",
    content: "World leaders from over 100 nations convened this week at the Global Summit 2025 to address one of humanity\'s most pressing challenges: climate change. Held in Geneva, the summit fostered high-stakes discussions on global emissions reduction, renewable energy investment, and environmental justice. With a renewed sense of urgency, delegates unveiled a historic framework for international cooperation, committing to accelerated climate goals and equitable resource transition. The event marked a pivotal moment of unity and determination as countries pledged to act decisively in the face of a rapidly warming planet.",
    category: 'World News',
    date: 'April 24, 2025',
    featured: false,
  },
  {
    id: 3,
    title: "Athlete achieves historic win at world championships",
    imgUrl: "https://images.unsplash.com/photo-1461897104016-0b3b00cc81ee?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "This landmark achievement not only signifies Warren\'s exceptional prowess and dedication but also stands as a testament to the",
    content: "World leaders from over 100 nations convened this week at the Global Summit 2025 to address one of humanity\'s most pressing challenges: climate change. Held in Geneva, the summit fostered high-stakes discussions on global emissions reduction, renewable energy investment, and environmental justice. With a renewed sense of urgency, delegates unveiled a historic framework for international cooperation, committing to accelerated climate goals and equitable resource transition. The event marked a pivotal moment of unity and determination as countries pledged to act decisively in the face of a rapidly warming planet.",
    category: 'World News',
    date: 'April 24, 2025',
    featured: false,
  },
  {
    id: 4,
    title: "Exploring the Intrincacies of Markets, Money, and Global Economies",
    imgUrl: "https://images.unsplash.com/photo-1549693578-d683be217e58?q=80&w=1177&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Investors react positively to recent economic indicators and corporate earnings.",
    content: "World leaders from over 100 nations convened this week at the Global Summit 2025 to address one of humanity\'s most pressing challenges: climate change. Held in Geneva, the summit fostered high-stakes discussions on global emissions reduction, renewable energy investment, and environmental justice. With a renewed sense of urgency, delegates unveiled a historic framework for international cooperation, committing to accelerated climate goals and equitable resource transition. The event marked a pivotal moment of unity and determination as countries pledged to act decisively in the face of a rapidly warming planet.",
    category: 'Economy',
    date: 'April 24, 2025',
    featured: true,
  },
 {
    id: 5,
    title: "A journey Trough Colors, Textures and Trends",
    imgUrl: "https://images.unsplash.com/photo-1448454050639-2f8d4bf26975?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Investors react positively to recent economic indicators and corporate earnings.",
    content: "World leaders from over 100 nations convened this week at the Global Summit 2025 to address one of humanity\'s most pressing challenges: climate change. Held in Geneva, the summit fostered high-stakes discussions on global emissions reduction, renewable energy investment, and environmental justice. With a renewed sense of urgency, delegates unveiled a historic framework for international cooperation, committing to accelerated climate goals and equitable resource transition. The event marked a pivotal moment of unity and determination as countries pledged to act decisively in the face of a rapidly warming planet.",
    category: 'Style',
    date: 'April 24, 2025',
    tagColor: 'bg-blue-500',
    featured: true,
  },
  {
    id: 6,
    title: "Inspiring Creativity and Fostering Artistic Expression",
    imgUrl: "https://images.unsplash.com/photo-1522003374706-1ee629dfab6d?q=80&w=1134&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Investors react positively to recent economic indicators and corporate earnings.",
    content: "World leaders from over 100 nations convened this week at the Global Summit 2025 to address one of humanity\'s most pressing challenges: climate change. Held in Geneva, the summit fostered high-stakes discussions on global emissions reduction, renewable energy investment, and environmental justice. With a renewed sense of urgency, delegates unveiled a historic framework for international cooperation, committing to accelerated climate goals and equitable resource transition. The event marked a pivotal moment of unity and determination as countries pledged to act decisively in the face of a rapidly warming planet.",
    category: 'Art',
    tagColor: 'bg-green-500',
    date: 'April 24, 2025',
    featured: true,
  },
]

const trendingNews:TrendingNewsItem[] = [
  { id:1,
    title: 'Tech giants unveil plans for the next generation AI assitants',
    imgUrl: 'https://images.unsplash.com/photo-1746046936818-8d432ebd3d0e?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    content: "World leaders from over 100 nations convened this week at the Global Summit 2025 to address one of humanity\'s most pressing challenges: climate change. Held in Geneva, the summit fostered high-stakes discussions on global emissions reduction, renewable energy investment, and environmental justice. With a renewed sense of urgency, delegates unveiled a historic framework for international cooperation, committing to accelerated climate goals and equitable resource transition. The event marked a pivotal moment of unity and determination as countries pledged to act decisively in the face of a rapidly warming planet.",
    date:'April 24, 2025',
    writer: 'Marvin Roy'
  },
   {id:2,
    title: 'Government faces backslash over proposed tax reform legislation',
    imgUrl: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    content: "World leaders from over 100 nations convened this week at the Global Summit 2025 to address one of humanity\'s most pressing challenges: climate change. Held in Geneva, the summit fostered high-stakes discussions on global emissions reduction, renewable energy investment, and environmental justice. With a renewed sense of urgency, delegates unveiled a historic framework for international cooperation, committing to accelerated climate goals and equitable resource transition. The event marked a pivotal moment of unity and determination as countries pledged to act decisively in the face of a rapidly warming planet.",
    date:'April 24, 2025',
    writer: 'Emma Wilson'
  },
   {id: 3,
    title: 'Community health initiative launches campaign to combat childhood',
    imgUrl: 'https://plus.unsplash.com/premium_photo-1675808577247-2281dc17147a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    content: "World leaders from over 100 nations convened this week at the Global Summit 2025 to address one of humanity\'s most pressing challenges: climate change. Held in Geneva, the summit fostered high-stakes discussions on global emissions reduction, renewable energy investment, and environmental justice. With a renewed sense of urgency, delegates unveiled a historic framework for international cooperation, committing to accelerated climate goals and equitable resource transition. The event marked a pivotal moment of unity and determination as countries pledged to act decisively in the face of a rapidly warming planet.",
    date:'April 24, 2025',
    writer: 'Elizabeth Smith'
  }
]

const team: TeamMember[] = [
  {
    name: "Marvin Roy",
    role: "Senior Writer",
    imgUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Marvin brings over a decade of editorial experience and a sharp eye for storytelling that resonates with readers."
  },
  {
    name: "Alex Morgan",
    role: "Journalist",
    imgUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Alex covers breaking news and human-interest stories with depth, clarity, and a strong commitment to facts."
  },
  {
    name: "Emma Wilson",
    role: "Publisher",
    imgUrl: "https://images.unsplash.com/photo-1604904612715-47bf9d9bc670?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Emma leads our publishing operations, ensuring timely and polished delivery of content across all platforms."
  },
  {
    name: "Elizabeth Smith",
    role: "Content Writer",
    imgUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=776&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Elizabeth crafts engaging and informative content with a focus on audience connection and SEO best practices."
  }
];


const blogPosts : BlogPost[]=[
  {
    id: 1,
    title: 'How to build a scalable design system from scratch',
    imgUrl: 'https://plus.unsplash.com/premium_photo-1708996796810-8bd0e0326ddf?q=80&w=834&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    content: "World leaders from over 100 nations convened this week at the Global Summit 2025 to address one of humanity\'s most pressing challenges: climate change. Held in Geneva, the summit fostered high-stakes discussions on global emissions reduction, renewable energy investment, and environmental justice. With a renewed sense of urgency, delegates unveiled a historic framework for international cooperation, committing to accelerated climate goals and equitable resource transition. The event marked a pivotal moment of unity and determination as countries pledged to act decisively in the face of a rapidly warming planet.",
    date: 'April 10,2025',
    estimated: 2
  },
  {
    id:2,
    title: 'The art of balancing creativity and user experience in design',
    imgUrl: 'https://plus.unsplash.com/premium_photo-1693842703094-a37be108f3f4?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    content: "World leaders from over 100 nations convened this week at the Global Summit 2025 to address one of humanity\'s most pressing challenges: climate change. Held in Geneva, the summit fostered high-stakes discussions on global emissions reduction, renewable energy investment, and environmental justice. With a renewed sense of urgency, delegates unveiled a historic framework for international cooperation, committing to accelerated climate goals and equitable resource transition. The event marked a pivotal moment of unity and determination as countries pledged to act decisively in the face of a rapidly warming planet.",
    date: 'April 10,2025',
    estimated: 2
  },
  {
    id:3,
    title: 'The science behind effective call-to-action buttons',
    imgUrl: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    content: "World leaders from over 100 nations convened this week at the Global Summit 2025 to address one of humanity\'s most pressing challenges: climate change. Held in Geneva, the summit fostered high-stakes discussions on global emissions reduction, renewable energy investment, and environmental justice. With a renewed sense of urgency, delegates unveiled a historic framework for international cooperation, committing to accelerated climate goals and equitable resource transition. The event marked a pivotal moment of unity and determination as countries pledged to act decisively in the face of a rapidly warming planet.",
    date: 'April 10,2025',
    estimated: 2
  },
  {
    id:4,
    title: '10 must-have features for a modern portfolio website',
    imgUrl: 'https://images.unsplash.com/photo-1559854036-2409f22a918a?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    content: "World leaders from over 100 nations convened this week at the Global Summit 2025 to address one of humanity\'s most pressing challenges: climate change. Held in Geneva, the summit fostered high-stakes discussions on global emissions reduction, renewable energy investment, and environmental justice. With a renewed sense of urgency, delegates unveiled a historic framework for international cooperation, committing to accelerated climate goals and equitable resource transition. The event marked a pivotal moment of unity and determination as countries pledged to act decisively in the face of a rapidly warming planet.",
    date: 'April 10,2025',
    estimated: 2
  },
  {
    id:5,
    title: 'How to create a seamless user journey on your website',
    imgUrl: 'https://plus.unsplash.com/premium_photo-1661589354357-f56ddf86a0b4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    content: "World leaders from over 100 nations convened this week at the Global Summit 2025 to address one of humanity\'s most pressing challenges: climate change. Held in Geneva, the summit fostered high-stakes discussions on global emissions reduction, renewable energy investment, and environmental justice. With a renewed sense of urgency, delegates unveiled a historic framework for international cooperation, committing to accelerated climate goals and equitable resource transition. The event marked a pivotal moment of unity and determination as countries pledged to act decisively in the face of a rapidly warming planet.",
    date: 'April 10,2025',
    estimated: 2
  },
  {
    id:6,
    title: 'Why mobile-first design is no longer optional',
    imgUrl: 'https://images.unsplash.com/photo-1534670007418-fbb7f6cf32c3?q=80&w=776&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    content: "World leaders from over 100 nations convened this week at the Global Summit 2025 to address one of humanity\'s most pressing challenges: climate change. Held in Geneva, the summit fostered high-stakes discussions on global emissions reduction, renewable energy investment, and environmental justice. With a renewed sense of urgency, delegates unveiled a historic framework for international cooperation, committing to accelerated climate goals and equitable resource transition. The event marked a pivotal moment of unity and determination as countries pledged to act decisively in the face of a rapidly warming planet.",
    date: 'April 10,2025',
    estimated: 2
  },
  


]

const podcasts : Podcast[] = [
  {
    id: 1,
    title: 'Social Media Power: Amplifying Your Blog\'s',
    description: 'Learn how to leverage social media platforms to increase blog traffic and engagement',
    imgUrl: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    audioUrl: 'http://thepodcastexchange.ca/s/Porsche-Macan-July-5-2018-1.mp3',
  },
  {
    id: 2,
    title: 'SEO Mastery: How to Rank Higher on Google',
    description: 'Get expert SEO tips to improve your blog\'s visibility and ranking',
    imgUrl: 'https://plus.unsplash.com/premium_photo-1684356819451-35a6a50ba57e?q=80&w=1084&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    audioUrl: 'http://thepodcastexchange.ca/s/Porsche-Macan-July-5-2018-1.mp3',

  },
  {
    id: 3,
    title: 'Monetizing Your Blog: Turning Passion Into Profit',
    description: 'Explore top strategies for making money from your blog',
    imgUrl: 'https://images.unsplash.com/photo-1640550294497-fe9cae1e7f27?q=80&w=776&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    audioUrl: 'http://thepodcastexchange.ca/s/Porsche-Macan-July-5-2018-1.mp3',
  },

]

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {children}
    </div>
  );
};

const SearchInput = ({ setSearchInput }: { setSearchInput: React.Dispatch<React.SetStateAction<string>>}) => {
    return(
      <>
        <FaSearch/>
        <input type="text" className="rounded-xl bg-gray-200 dark:bg-gray-white dark:text-black px-3" onChange={(e) => setSearchInput(e.target.value)}/>
      </>
    )
  }

  const StaffModal = ({
  isOpen,
  onClose,
  staff,
}: {
  isOpen: boolean;
  onClose: () => void;
  staff: TeamMember | null;
}) => {
  if (!isOpen || !staff) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 max-w-md w-full relative"
      >
        <button
          onClick={onClose}
          className="text-sm text-red-500 float-right mb-2"
        >
          Close
        </button>
        <div className="flex items-center space-x-4 mb-4">
          <img
            src={staff.imgUrl}
            alt={staff.name}
            className="w-40 h-40 rounded-full object-cover object-top"
          />
          <div>
            <h2 className="text-lg font-bold text-gray-800 dark:text-white">{staff.name}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-300">{staff.role}</p>
          </div>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-200">{staff.bio}</p>
      </div>
    </div>
  );
};

const PostModal = ({
  isOpen,
  onClose,
  post,
}: {
  isOpen: boolean;
  onClose: () => void;
  post: BlogPost|null;
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm overflow-y-auto">
    <div className="relative w-full max-w-xl mx-auto my-12 px-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 max-h-[90vh] overflow-y-auto relative">
        <button
          onClick={onClose}
          className="text-sm text-red-500 float-right mb-2"
        >
          Close
        </button>
        <h2 className="text-2xl font-bold">{post?.title}</h2>
        <img
          src={post?.imgUrl}
          alt={post?.title}
          className="mt-4 w-full h-64 object-cover rounded"
        />
        <p className="text-sm text-gray-600 mt-4">
          Posted on: <strong>{post?.date}</strong>
        </p>
        <p className="text-sm mt-2 text-gray-500">
          Estimated read time: {post?.estimated} min
        </p>
        <p className="text-sm mt-2 text-gray-800 dark:text-white py-2">
          {post?.content}
        </p>
      </div>
    </div>
    </div>
  );
};

const NewsModal = ({ isOpen, onClose, news }: { isOpen: boolean, onClose: () => void, news: NewsItem|TrendingNewsItem | null }) => {
  if (!isOpen) return null;
  return (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm overflow-y-auto">
    <div className="relative w-full max-w-xl mx-auto my-12 px-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 max-h-[90vh] overflow-y-auto relative">
        <button onClick={onClose} className="text-sm text-red-500 float-right">Close</button>
        <h2 className="text-2xl font-bold">{news?.title}</h2>
        <p className="text-gray-600 mb-4 py-2">{news?.description}</p>
        <p className="text-gray-800 dark:text-gray-300 text-justify">{news?.content}</p>
        <img src={news?.imgUrl} alt={news?.title} className="mt-4 w-full h-64 object-cover rounded" />
      </div>
    </div>
  </div>
  );
};

const PodcastModal = ({
  isOpen,
  onClose,
  podcast,
}: {
  isOpen: boolean;
  onClose: () => void;
  podcast: Podcast|null;
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm overflow-y-auto">
    <div className="relative w-full max-w-xl mx-auto my-12 px-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 max-h-[90vh] overflow-y-auto relative">
        <button onClick={onClose} className="text-sm text-red-500 float-right">
          Close
        </button>
        <h2 className="text-xl font-bold mb-2">{podcast?.title}</h2>
        <p className="text-gray-600 mb-4 py-2">{podcast?.description}</p>
        <img
          src={podcast?.imgUrl}
          alt={podcast?.title}
          className="w-full h-48 object-cover rounded mb-4"
        />
        
        {podcast?.audioUrl ? (
          <audio controls className="w-full">
            <source src={podcast.audioUrl} type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>
        ) : (
          <p className="text-sm text-gray-400 italic">
            Audio player coming soon.
          </p>
        )}
      </div>
    </div>
    </div>
  );
};


const TrendingNewsCard = (props : {id:number, title:string, date:string, writer:string, onClick:() => void}) => {
  return(
    <article
      onClick={props.onClick}
      className="flex space-x-3 hover:bg-gray-50 dark:hover:bg-gray-800 p-3 rounded-lg transition-colors cursor-pointer"
    >
      <div className="w-14 h-14 rounded-lg flex items-start justify-center">
        <div className="bg-red-600 text-white text-xs px-1">{props.id}</div>
      </div>
      <div>
        <h4 className="font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
          {props.title}
        </h4>
        <div className="flex flex-row justify-between">
          <span className="text-xs text-gray-500 dark:text-gray-400">{props.date}</span>
          <span className="text-xs text-gray-500 dark:text-gray-400">{props.writer}</span>
        </div>
        
      </div>
    </article>
  )
}

const FeaturedNewsCard = (props : {title:string, imgUrl: string, description: string, category:string, titleStyle?: string, tagColor?: string, containerClass?: string, onClick: () => void}) => {
  return (
     <section className={`${props.containerClass} bg-white dark:bg-gray-900 rounded-xl shadow-md overflow-hidden border border-gray-100 dark:border-gray-800`}>
            <div className="relative h-full">
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
              <img
                src={props.imgUrl}
                alt="Featured news"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 p-8 z-20">
                <div className="flex items-center space-x-2 mb-2">
                  <span className={`px-3 py-1 ${props.tagColor ?? 'bg-red-600'} text-black text-xs font-bold`}>{props.category.toUpperCase()}</span>
                </div>
                <h2 className={`${props.titleStyle ?? 'text-3xl'}  font-bold text-white hover:text-blue-300 transition-colors cursor-pointer`}  onClick={props.onClick}>
                  {props.title}
                </h2>
              </div>
            </div>
          </section>
  )
}

const StaffCard = (props : { name: string, role: string, imgUrl: string, onClick:() => void}) => {
    
    return (
     <div
  className={`
    dark:bg-[#302f33]
    pb-4
    rounded-xl
    flex flex-col
    justify-between
    items-center
    cursor-pointer
    max-w-[300px]
    h-full
  `}
  
>
  <div className="rounded-xl w-full max-h-[400px] overflow-hidden" onClick={props.onClick}>
    <img
      src={props.imgUrl}
      alt=""
      className="object-cover w-full h-full"
    />
  </div>

  <div className="w-full mt-auto px-4 pt-4">
    <h2 className="text-md font-semibold text-black dark:text-white" onClick={props.onClick}>
      {props.name}
    </h2>
    <p className="text-sm text-gray-500">{props.role}</p>
  </div>
</div>

    );
  }

const NewsCardLatest = ({
  title,
  imgUrl,
  description,
  date,
  category,
  onClick,
}: {
  title: string;
  imgUrl: string;
  description: string;
  date: string;
  category: string;
  onClick: () => void;
}) => {
  return (
    <article className="bg-white dark:bg-slate-800 rounded-xl p-4 hover:shadow-xl transition-shadow cursor-pointer">
      <div className="flex flex-col sm:grid sm:grid-cols-5 gap-4">
        {/* Image */}
        <div className="w-full sm:col-span-2 h-48 sm:h-44 rounded-xl overflow-hidden">
          <img
            src={imgUrl}
            alt={title}
            className="w-full h-full object-cover rounded-xl"
          />
        </div>

        {/* Text Content */}
        <div className="flex flex-col justify-between sm:col-span-3 w-full">
          <div>
            <h2
              className="text-lg font-semibold text-black dark:text-white mb-1"
              onClick={onClick}
            >
              {title}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-300 mb-2">
              {description}
            </p>
          </div>
          <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
            <span>{category}</span>
            <span>{date}</span>
          </div>
        </div>
      </div>
    </article>
  );
};

const PostCard = (props : { title: string, date: string, estimated: number, imgUrl: string, onClick:()=>void}) => {
  
  return (
    <div
      className={`
        flex flex-col
        justify-between
        
        rounded-xl
        py-4
        h-full
        
        
      `}
    >
      <div className="w-full h-40 mb-4 overflow-hidden rounded-xl">
        <img
          src={props.imgUrl}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col justify-between flex-grow">
        <h2 className="text-lg font-semibold text-black dark:text-white cursor-pointer" onClick={props.onClick}>
          {props.title}
        </h2>
        <div className="flex justify-between text-xs py-2 text-gray-500 dark:text-gray-300">
          <span>{props.date}</span>
          <span>{props.estimated} min read</span>
        </div>
       <button
        className="cursor-pointer mt-4 px-4 py-1 w-auto self-start text-red-600 border border-red-600 bg-transparent rounded-3xl hover:bg-red-600 hover:text-white transition-colors"
        onClick={props.onClick}
      >
        Read more
      </button>
      </div>
    </div>
  );
}

const PodcastCard = (props : { title: string, description: string, imgUrl: string, onClick: () => void}) => {
  
  return (
    <div
  className={`
    rounded-xl py-4
    flex flex-col
    items-center
    
    w-full
    sm:w-[300px]
    h-[400px]
    
  `}
  
>
  <div className="rounded-xl overflow-hidden h-52 mb-4 w-full">
    <img
      src={props.imgUrl}
      alt=""
      className="object-cover w-full h-full"
    />
  </div>

  <div className="flex flex-col items-start justify-start flex-grow w-full px-4 md:px-0">
    <h2 className="text-lg font-semibold text-black dark:text-white cursor-pointer" onClick={props.onClick}>
      {props.title}
    </h2>
    <p className="text-sm text-gray-500">{props.description}</p>
    <div className="mt-auto pt-4">
      <button className="text-black dark:text-white cursor-pointer transition-colors text-sm font-semibold" onClick={props.onClick}>
        Listen now
      </button>
    </div>
  </div>
</div>

  );
}
const Header = ({
  setShowToast,
  setSearchInput,
}: {
  setShowToast: React.Dispatch<React.SetStateAction<boolean>>;
  setSearchInput: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = ["About", "Economy", "Style", "Art", "Agency"];

  return (
    <header className={`${montserrat.className} bg-white dark:bg-gray-900 shadow-sm sticky top-0 z-50 border-b border-gray-100 dark:border-gray-800 `}>
      <div className="container mx-auto px-4 py-3 flex items-center justify-between max-w-[1200px]">
        <div className="flex items-center space-x-2">
          <SearchInput setSearchInput={setSearchInput} />
        </div>
        <nav className="hidden md:flex space-x-6">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              onClick={(e) => {
                e.preventDefault();
                setShowToast(true);
              }}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex space-x-4 text-gray-600 dark:text-gray-300">
          <a href="#" 
            onClick={(e) => {
                e.preventDefault();
                setShowToast(true);
              }}
            className="hover:text-blue-500">
            <FaFacebook />
          </a>
          <a 
            href="#" 
            className="hover:text-blue-400"
            onClick={(e) => {
                e.preventDefault();
                setShowToast(true);
              }}>
            <FaInstagram />
          </a>
          <a href="#" onClick={(e) => {
                e.preventDefault();
                setShowToast(true);
              }} 
              className="hover:text-pink-500">
            <FaLinkedin />
          </a>
        </div>

        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-gray-700 dark:text-gray-300">
            {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden px-4 pb-4">
          <nav className="flex flex-col space-y-2 mt-2 border-t border-gray-200 dark:border-gray-700 pt-4">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                onClick={(e) => {
                  e.preventDefault();
                  setShowToast(true);
                  setMenuOpen(false);
                }}
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="flex space-x-4 mt-4 text-gray-600 dark:text-gray-300">
            <a href="#" 
              className="hover:text-blue-500" 
              onClick={(e) => {
                e.preventDefault();
                setShowToast(true);
              }}>
              <FaFacebook />
            </a>
            <a href="#" 
              className="hover:text-blue-400" 
              onClick={(e) => {
                e.preventDefault();
                setShowToast(true);
              }}>
                <FaInstagram />
            </a>
            <a href="#" 
              className="hover:text-pink-500" 
              onClick={(e) => {
                e.preventDefault();
                setShowToast(true);
              }}>
                <FaLinkedin />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

const MainContent = ({ setShowToast, filterContent }: { setShowToast: React.Dispatch<React.SetStateAction<boolean>>, filterContent: FilterContentFn  }) => {
  
  const [selectedNews, setSelectedNews] = useState<NewsItem |TrendingNewsItem| null>(null);
  const [selectedPodcast, setSelectedPodcast] = useState<Podcast | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<TeamMember | null>(null);
  const filteredPosts = filterContent<BlogPost>(blogPosts, ['title']);
  const filteredNews = filterContent<NewsItem>(news, ['title', 'description']);
  const filteredTrendingNews = filterContent<TrendingNewsItem>(trendingNews, ['title']);
  const filteredPodcasts = filterContent<Podcast>(podcasts, ['title','description']);
  const featuredNews = filteredNews.filter(item => item.featured)

  return (
    <main className="flex-grow container max-w-[1200px] mx-auto px-4 py-8">
      <NewsModal isOpen={!!selectedNews} news={selectedNews} onClose={()=>{setSelectedNews(null)}}/>
      <PodcastModal isOpen={!!selectedPodcast} podcast={selectedPodcast} onClose={()=>{setSelectedPodcast(null)}}/>
      <PostModal isOpen={!!selectedPost} post={selectedPost} onClose={()=>{setSelectedPost(null)}}/>
      <StaffModal isOpen={!!selectedStaff} staff={selectedStaff} onClose={()=>setSelectedStaff(null)}/>
     
      <div className="w-full text-center">
        <h1 className="text-[9vh] lg:text-[10vw] font-bold whitespace-nowrap">NEWS 24</h1>
      </div>
        <div className="lg:col-span-2 space-y-8 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-y-4 lg:gap-8">
         
          {featuredNews
            .filter((_, i) => i === 0)
            .map(item => (
              <div key={item.id} className="col-span-2">
                <FeaturedNewsCard
                    key={item.id}
                    title={item.title}
                    titleStyle='text-md sm:text-3xl'
                    category={item.category}
                    containerClass="h-full"
                    imgUrl={item.imgUrl || 'https://via.placeholder.com/150'}
                    description={item.description}
                    onClick={() => setSelectedNews(item)}/>
              </div>
            ))
          }
          <div className="col-span-1 space-y-2 ">
            {featuredNews
              .filter((_, i) => i > 0 && i < 3)
              .map(item => (
                <FeaturedNewsCard 
                    key={item.id}
                    title={item.title}
                    titleStyle='text-md'
                    tagColor={item.tagColor}
                    category={item.category}
                    imgUrl={item.imgUrl || 'https://via.placeholder.com/150'}
                    description={item.description}
                    onClick={() => setSelectedNews(item)}/>
              ))
            }
           
          </div>
        </div>
          <section className="grid grid-cols-2 lg:grid-cols-3 sm:gap-8 ">
            <div className="col-span-3 flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Latest News</h3>
            </div>
            <div className="col-span-2 space-y-8">
              <div className="space-y-6">
                {filteredNews.length > 0 ? filteredNews.filter(item => !item.featured).map(item => (
                  <NewsCardLatest
                    key={item.id}
                    title={item.title}
                    description={item.description}
                    imgUrl={item.imgUrl || 'https://via.placeholder.com/150'}
                    date={item.date}
                    category={item.category}
                    onClick={()=>{setSelectedNews(item)}}
                  />
                )) : 'No results'}
              </div>
              <div>
                <button className="border text-red-600 border-red-600 px-4 py-2 rounded-sm mb-4" onClick={() => setShowToast(true)}>
                  View All
                </button>
              </div>
            </div>
            <div className="col-span-2 lg:col-span-1">
              <section className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800 ">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Trending News</h3>
                <div className="space-y-4">
                  {filteredTrendingNews.length > 0 ? filteredTrendingNews.map(item => (
                    <TrendingNewsCard id={item.id} key={item.id} title={item.title} writer={item.writer} date={item.date} onClick={() => setSelectedNews(item)}/>
                  )) : 'No results'}
                </div>
              </section>
            </div>
          </section>
        </div>
        <div className="space-y-8">
          <section>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Staff Writers</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {team.map(member => (
                <StaffCard
                  key={member.name}
                  name={member.name}
                  role={member.role}
                  imgUrl={member.imgUrl}
                  onClick={() => setSelectedStaff(member)}
                  
                />))}
            </div>
          </section>
          <section>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Popular Blogs</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {filteredPosts.length > 0 ? filteredPosts.map(post => (
                <PostCard key={post.id} title={post.title} imgUrl={post.imgUrl} date={post.date} estimated={post.estimated} onClick={()=>setSelectedPost(post)}/>
              )) : 'No results'}
            </div>
          </section>
          <section className="py-6 rounded-xl">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Latest Podcast</h3>
            <div className="space-y-4 flex flex-col sm:flex-row sm:space-x-4 sm:space-y-0 ">
              {
                filteredPodcasts.length > 0 ?
                filteredPodcasts.map(podcast => (
                  <PodcastCard 
                    key={podcast.id}
                    title={podcast.title} 
                    description={podcast.description} 
                    imgUrl={podcast.imgUrl}
                    onClick={()=>setSelectedPodcast(podcast)}/>    
                )) : 'No results'
              }
            </div>
            <div className="w-full text-center mt-6">
              <button className="bg-red-600 rounded-md text-white px-4 py-2" onClick={() => setShowToast(true)}>Browse All Podcasts</button>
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
    <section className="bg-[#242424] py-16 px-4 sm:px-8 mb-8 rounded-lg shadow-lg max-w-[800px] mx-auto">
      <div className="text-center space-y-6">
        <h2 className="text-white text-lg sm:text-xl font-semibold">
          Get the news in front line by subscribing to our latest updates
        </h2>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-full sm:max-w-md mx-auto"
        >
          <input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 w-full px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white"
            required
          />
          <button
            type="submit"
            className="px-6 py-3 w-full sm:w-auto bg-red-600 text-white font-bold rounded-lg hover:bg-red-500 transition-colors"
          >
            SUBSCRIBE NOW
          </button>
        </form>

        {subscribeSuccess && (
          <p className="text-sm text-white/80">
            Thank you for subscribing! We&apos;ll send you the latest updates.
          </p>
        )}
      </div>
    </section>
  );
};

const Footer = ({ setShowToast }: { setShowToast: React.Dispatch<React.SetStateAction<boolean>> }) => {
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
    <footer className={`bg-[#242424] text-white py-24 border-t border-gray-800 ${montserrat.className}`}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-8 mb-8">
          <div className="col-span-2 pr-20">
            <div className="flex items-center space-x-2 mb-4">
              <span className="font-bold text-xl">NEWS 24</span>
            </div>
            <p className="text-white mb-4 text-sm">Subscribe to our newsletter</p>
            <div>
              <form onSubmit={handleSubmit} className="flex space-x-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="px-4 py-2 h-8 rounded-full text-black placeholder-gray-500 w-full focus:outline-none focus:ring-2 focus:ring-blue-600"
                  required
                />
                <button className="px-2 py-2 bg-white rounded-full transition-colors" type="submit">
                  <FaArrowRight className="text-black" />
                </button>
              </form>
            </div>
            {subscribeSuccess && (
                <p className="mt-4 text-sm text-white/80">
                  Thank you for subscribing! We&apos;ll send you the latest updates.
                </p>
              )}
            <p className="text-xs text-white mb-4 mt-4">From breaking news to thought-provoking opinion pieces our newsletter keeps you informed & engaged</p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Page</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" 
                  className="text-gray-400 hover:text-white transition-colors" 
                  onClick={(e) => {
                  e.preventDefault(); 
                  setShowToast(true); 
                }}>
                  About
                </a>
              </li>
              <li>
                <a href="#" 
                  className="text-gray-400 hover:text-white transition-colors" 
                  onClick={(e) => {
                  e.preventDefault(); 
                  setShowToast(true); 
                }}>
                  News
                </a>
              </li>
              <li>
                <a href="#" 
                  className="text-gray-400 hover:text-white transition-colors" 
                  onClick={(e) => {
                  e.preventDefault(); 
                  setShowToast(true); 
                }}>
                  Authors
                </a>
              </li>
              <li>
                <a href="#" 
                  className="text-gray-400 hover:text-white transition-colors" 
                  onClick={(e) => {
                  e.preventDefault(); 
                  setShowToast(true); 
                }}>
                  Subscription
                </a>
              </li>
              <li>
                <a href="#" 
                  className="text-gray-400 hover:text-white transition-colors" 
                  onClick={(e) => {
                  e.preventDefault(); 
                  setShowToast(true); 
                }}>
                  Contact us
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" 
                  className="text-gray-400 hover:text-white transition-colors" 
                  onClick={(e) => {
                  e.preventDefault(); 
                  setShowToast(true); 
                }}>
                  Business
                </a>
              </li>
              <li>
                <a href="#" 
                  className="text-gray-400 hover:text-white transition-colors" 
                  onClick={(e) => {
                  e.preventDefault(); 
                  setShowToast(true); 
                }}>
                  Technology
                </a>
              </li>
              <li>
                <a href="#" 
                  className="text-gray-400 hover:text-white transition-colors" 
                  onClick={(e) => {
                  e.preventDefault(); 
                  setShowToast(true); 
                }}>
                  Sports
                </a>
              </li>
              <li>
                <a href="#" 
                  className="text-gray-400 hover:text-white transition-colors" 
                  onClick={(e) => {
                  e.preventDefault(); 
                  setShowToast(true); 
                }}>
                  Health
                </a>
              </li>
              <li>
                <a href="#" 
                  className="text-gray-400 hover:text-white transition-colors" 
                  onClick={(e) => {
                  e.preventDefault(); 
                  setShowToast(true); 
                }}>
                  Politics
                </a>
              </li>
              <li>
                <a href="#" 
                  className="text-gray-400 hover:text-white transition-colors" 
                  onClick={(e) => {
                  e.preventDefault(); 
                  setShowToast(true); 
                }}>
                  World News
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" 
                  className="text-gray-400 hover:text-white transition-colors" 
                  onClick={(e) => {
                  e.preventDefault(); 
                  setShowToast(true); 
                }}>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" 
                  className="text-gray-400 hover:text-white transition-colors" 
                  onClick={(e) => {
                  e.preventDefault(); 
                  setShowToast(true); 
                }}>
                  Advertise
                </a>
              </li>
              <li>
                <a href="#" 
                  className="text-gray-400 hover:text-white transition-colors" 
                  onClick={(e) => {
                  e.preventDefault(); 
                  setShowToast(true); 
                }}>
                  Terms  & Conditions
                </a>
              </li>
              <li>
                <a href="#" 
                  className="text-gray-400 hover:text-white transition-colors" 
                  onClick={(e) => {
                  e.preventDefault(); 
                  setShowToast(true); 
                }}>
                  License
                </a>
              </li>
            </ul>
            
          </div>
          <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2">
            <a href="#" 
              className="text-gray-400 hover:text-white transition-colors" 
              onClick={(e) => {
                e.preventDefault();
                setShowToast(true);
              }}>
              <FaFacebook/>
            </a>
            <a href="#" 
              className="text-gray-400 hover:text-white transition-colors" 
              onClick={(e) => {
                e.preventDefault();
                setShowToast(true);
              }}>
              <FaInstagram/>
            </a>
            <a href="#" 
              className="text-gray-400 hover:text-white transition-colors" 
              onClick={(e) => {
                e.preventDefault();
                setShowToast(true);
              }}>
              <FaLinkedin/>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const NewsPortal = () => {
  const [showToast, setShowToast] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const filterContent : FilterContentFn = (items, fields) => {
  return items.filter((item) =>
    fields.some((field) => {
      const value = item[field as keyof typeof item];
      return typeof value === 'string' && value.toLowerCase().includes(searchInput.toLowerCase());
    })
  );
};

  return (
    <Layout>
      <Header setShowToast={setShowToast} setSearchInput={setSearchInput}/>
      <MainContent setShowToast={setShowToast} filterContent={filterContent}/>
      <Newsletter />
      <Footer setShowToast={setShowToast}/>
      {showToast && (
        <Toast
          message="Coming soon!"
          onClose={() => setShowToast(false)}
        />
      )} 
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