import { ST } from 'next/dist/shared/lib/utils';
import { useState, useEffect } from 'react';
import { FaPlus, FaMinus, FaArrowLeft, FaSearch, FaSlidersH, FaChevronRight } from 'react-icons/fa';
import { Outfit } from 'next/font/google';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300','400','500','700'],
  variable: '--font-outfit',
  display: 'swap',
});
interface Goal {
  id: number;
  name: string;
  targetAmount: number;
  currentAmount: number;
}

interface SampleGoal {
  id: number;
  name: string;
  defaultAmount: number;
}


interface Saving {
  goal: Goal
  amount: number;
  date: Date;
}

interface Income {
  amount: number;
  date: Date;
}

interface ProgressBarProps {
  percentage: number;
  heightClass?: string;
  bgClass?: string;    
  fillClass?: string;  
}

const App = () => {
  const [goals, setGoals] = useState<SampleGoal[]>([
    { id: 1, name: 'Private home', defaultAmount: 3000},
    { id: 2, name: 'College', defaultAmount: 50000},
    { id: 3, name: 'Car', defaultAmount: 20000, },
    { id: 4, name: 'Vacation', defaultAmount: 20003},
    { id: 5, name: 'Ski resort', defaultAmount: 20000, },
    { id: 6, name: 'Kindergarten', defaultAmount: 20000, },
    { id: 7, name: 'Kindergarten', defaultAmount: 20000, },
    { id: 8, name: 'Kindergarten', defaultAmount: 20000, },
  ]);

  const [route, setRoute] = useState<'home' | 'track' | 'select'>('home');

  const navigate = (to: 'home' | 'track' | 'select') => setRoute(to);


  const [selectedGoals, setSelectedGoals] = useState<Goal[]>([]);

  const [savings, setSavings] = useState([{
    date: new Date(),
    amount: 10000,
  }]);

  const [newGoal, setNewGoal] = useState<Goal>({
    name: '',
    targetAmount: '',
    currentAmount: '',
  });

  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);

  useEffect(() => {
    const savedGoals = localStorage.getItem('goals');
    if (savedGoals) {
      setGoals(JSON.parse(savedGoals));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('goals', JSON.stringify(goals));
  }, [goals]);

 const handleSelectGoal = (goalId: number) => {
    const goal = goals.find(g => g.id === goalId);
    if (goal) {
      setSelectedGoals(prev => {
        if (prev.some(g => g.id === goalId)) {
          return prev.filter(g => g.id !== goalId);
        } else {
          return [...prev, { ...goal, targetAmount: goal.defaultAmount }];
        }
      });
    }
  };

  const handleAddProgress = (id: number, amount: number) => {
    setGoals(prev => prev.map(goal =>
      goal.id === id
        ? { ...goal, currentAmount: goal.currentAmount + amount }
        : goal
    ));
  };

  const calculateProgress = (goal: Goal) => {
    return (goal.currentAmount / goal.targetAmount) * 100;
  };

  const calculateRemaining = (goal: Goal) => {
    return goal.targetAmount - goal.currentAmount;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const GoalCard = (props) => {
    const [selected, setSelected] = useState(false);
    return (
      <div
      onClick={() => setSelected(!selected)}
      className={`
        
        ${selected ? 'bg-[#c7e0af]' : 'bg-[#302f33]'}
        rounded-xl shadow-lg p-4
        flex-col items-center
        hover:shadow-xl transition-shadow
        cursor-pointer
      `}
    >
      <div className="rounded-xl overflow-hidden w-full mb-4">
        <img
          src="https://onekindesign.com/wp-content/uploads/2021/05/Modern-Split-level-House-Renovation-SMPL-Design-Studio-06-1-Kindesign.jpg"
          alt=""
          className="object-cover w-full h-auto"
        />
      </div>
      <div className="flex w-full items-center justify-between">
        <div>
          <h2 className={`text-xl font-semibold ${selected ? 'text-black' : 'text-white'}`}>{props.title}</h2>
          <p className="text-slate-500">from {props.fromPrice}</p>
        </div>
        <button
          onClick={e => {
            e.stopPropagation()
            setSelected(!selected)
            handleSelectGoal(props.id)
          }}
          className="p-2 bg-white text-black rounded-lg transition-colors"
        >
          {selected ? <FaMinus /> : <FaPlus />}
        </button>
      </div>
    </div>
    );
  }

  const GoalCardProgress = (props) => {
    const [selected, setSelected] = useState(false);
    return (
      <div className={`${selected ? 'border-2 border-[#c7e0af]' : 'border-2 border-transparent'} rounded-xl w-[350px] my-2`}>
        <div
        onClick={() => setSelected(!selected)}
        className={`
          inline-flex
          ${selected ? 'bg-[#c7e0af] border-4 border-black' : 'bg-[#302f33] border-4 border-transparent'}
          rounded-xl shadow-lg p-4
          flex-col items-center
          hover:shadow-xl transition-shadow
          cursor-pointer
          
        `}
      >
        <div className="grid grid-cols-[3fr_9fr_1fr] gap-4 mb-2">
          <div className='w-[80px] rounded-xl overflow-hidden '>
            <img
              src="https://stmodwenhomes.co.uk/wp-content/uploads/2022/10/ST5F1A1-400x400.jpg.webp"
              alt=""
              className="object-cover h-auto"
            />
          </div>
          <div className='flex flex-col justify-center w-full'>
            <h2 className={`text-xl font-semibold ${selected ? 'text-black' : 'text-white'}`}>{props.title}</h2>
            <span className={`${selected ? 'text-black' : 'text-white'}`}>Indivual - Real Estate</span>
          </div>
          <div className='flex items-start mt-4 justify-end'>
            <FaChevronRight className={`${selected ? 'text-black' : 'text-white'}`}/>
          </div>
        </div>
        <ProgressBar
          percentage={10}
          heightClass="h-2"
        />
        <div className={`flex w-full items-center justify-between ${selected ? 'text-black' : 'text-white'}`}>
          <span>{props.fromPrice}</span>
          <span>{props.fromPrice}</span>
        </div>
      </div>
    </div>
    );
  }

  const ProgressBar: React.FC<ProgressBarProps> = ({
    percentage,
    heightClass = 'h-2',
    bgClass = 'bg-gray-600',
    fillClass = 'bg-black',
  }) => (
    <div className={`w-full ${bgClass} rounded-full overflow-hidden ${heightClass}`}>
      <div
        className={`${fillClass} h-full rounded-full transition-all duration-300`}
        style={{ width: `${Math.max(0, Math.min(100, percentage))}%` }}
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        role="progressbar"
      />
    </div>
  );

  interface MonthBarProps {
  month: string
  percentage: number   // 0–100
}

const MonthBar: React.FC<MonthBarProps> = ({ month, percentage }) => (
  <div className="w-24 bg-gray-900 rounded-2xl overflow-hidden">
    <div
      className="h-12 pl-2 pt-2 flex text-white text-sm font-semibold"
      style={{
        backgroundImage:
          'repeating-linear-gradient(45deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 1px, transparent 1px, transparent 8px)',
      }}
    >
      {month}
    </div>
    <div className="h-36 bg-[#302f33] relative rounded-t-xl">
      <div
        className="absolute bottom-0 bg-purple-400 text-black text-xs font-bold px-2 py-1 transition-[width] duration-300 overflow-hidden whitespace-nowrap w-full rounded-t-xl"
        style={{ height: `${Math.max(0, Math.min(100, percentage))}%` }}
      >
        {percentage}%
      </div>
    </div>
  </div>
)

  const Header = (props) => {
    return (
      <header className="text-center mb-12">
        <div className='flex flex-row justify-between items-center mb-6'>
          <div className="flex justify-left items-center gap-3 mb-3 bg-black">
            <FaArrowLeft/>
            Back
          </div>
          <div>
            {props.children}
          </div>
        </div>
        
      </header>
    );
  }
  
  const Button = (props) => {
    return(
      <button
        onClick={props.onClick}
        className="px-4 py-2 w-full bg-[#bfa1e7] text-black font-bold rounded-full transition-colors"
      >
        {props.title}
      </button>
    )
  }

  const IconButton = (props) => {
    return(
      <button
        onClick={props.onClick}
        className="p-2 bg-transparent text-white border-white border rounded-[100%] transition-colors"
      >
        {props.children}
      </button>
    )
  }

  const SearchButton = (props) => {
    return(
      <IconButton>
        <FaSearch/>
      </IconButton>
    )
  }

  const ImageCard = (props) => {
    return (
      <div className={`inline-block rounded-2xl max-w-[200px] border-white border ${props.className || ''}`}>
        <div className="rounded-2xl border-black border-4">
          <img
            src={props.src}
            alt={props.alt}
            className="rounded-xl shadow-lg w-full h-auto"
          />
        </div>
      </div>
    );
  }

  const PlusButton = (props) => {
    return(
      <IconButton>
        <FaPlus/>
      </IconButton>
    )
  }

  const StackedCards = () => {
    return(
      <div className="relative flex justify-center items-center h-[260px] mb-8">
            {/* Left card */}
            <ImageCard
              src="https://stmodwenhomes.co.uk/wp-content/uploads/2022/10/ST5F1A1-400x400.jpg.webp"
              className="absolute left-1/2 -translate-x-[90%] z-10 scale-90 opacity-70 -rotate-12"
            />
            {/* Right card */}
            <ImageCard
              src="https://stmodwenhomes.co.uk/wp-content/uploads/2022/10/ST5F1A1-400x400.jpg.webp"
              className="absolute left-1/2 -translate-x-[10%] z-10 scale-90 opacity-70 rotate-12"
            />
            {/* Center card */}
            <ImageCard
              src="https://stmodwenhomes.co.uk/wp-content/uploads/2022/10/ST5F1A1-400x400.jpg.webp"
              className="relative z-20"
            />
          </div>
    )
  }
 
  const HomeScreen = (props: {navigate: (to: string) => void}) => {
    return (
      <>
        <StackedCards/>
        <div>
          <h1 className="text-4xl font-bold text-center text-white mb-6"><q>How soon can I buy a ...?</q></h1>
          <p className="text-lg text-center text-slate-300 mb-8">We&apos;ll analyze data from your linked accounts to se how you&apos;re doing and where can you go in the future.</p>
          
        </div>
        <div className='max-w-[400px] mx-auto mb-8'>
          <Button title="Analyze" onClick={() => props.navigate('select')}/>
        </div>
      </>
    )
  }

  const SelectScreen = (props: {navigate: (to: string) => void}) => {
    return (
      <>
        <div className='flex flex-col items-start'>
          <h2 className="text-4xl font-bold text-center text-white mb-6">Select your goals</h2>
          <p className="text-lg text-slate-300 mb-8">
            Choose what you want to save, and we&apos;ll tell you when you can afford them.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
          {goals.map(goal => (
            <GoalCard
              key={goal.id}
              title={goal.name}
              fromPrice={formatCurrency(goal.defaultAmount)}
            />
          ))}
        </div>
        <div className='max-w-[400px] mx-auto mb-8'>
          <Button title="Continue" onClick={() => props.navigate('track')}/>
        </div>
      </>
    )
  }

  const DashboardControls: React.FC = () => (
    <div className="flex flex-col items-end space-x-6">
      <select className="bg-zinc-800 text-white text-sm rounded-full px-2 py-2">
        <option>Monthly</option>
        <option>Yearly</option>
      </select>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-1">
          <span className="inline-block w-2 h-2 bg-[#302f33] rounded-full" />
          <span className="text-sm text-white">Income</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="inline-block w-2 h-2 bg-purple-400 rounded-full" />
          <span className="text-sm text-white">Saving</span>
        </div>
      </div>
    </div>
);

  const Summary = () => {
    const totalSaving = savings.reduce((acc, saving) => acc + saving.amount, 0);
    return (
      <div className='flex flex-row justify-between'>
        <div>
          <span>Total saving</span>
          <h2 className="text-4xl font-bold text-white mb-6">{formatCurrency(totalSaving)}</h2>
        </div>
        <DashboardControls/>
      </div>
    )
  }

  const TrackScreen = () => {
    return (
      <>
      <div>
        <Summary/>
      </div>
      <div>
        {
          savings.map((saving, index) => (
            <div key={index} className="flex items-center justify-between mb-4">
             <MonthBar
              month={saving.date.toLocaleString('en', { month: 'long' })}
              percentage={60}/>
            </div>
          ))
        }
       
      </div>
        <div className='flex flex-row justify-between items-center mb-6'>
          <span>Goals</span>
          <FaSlidersH/>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-8">
        {goals.map(goal => (
          <GoalCardProgress
            key={goal.id}
            title={goal.name}
            fromPrice={formatCurrency(goal.defaultAmount)}
          />
        ))}
      </div>
      </>
    )
  }



  return (
    
    <div className={`min-h-screen bg-black from-slate-50 to-slate-100 p-6 ${outfit.variable} font-sans`}>
      <Header>
        {route === 'track' && <PlusButton/>}
        {route === 'select' && <SearchButton/>}  
      </Header>
      {route === 'home' && <HomeScreen navigate={navigate} />}
      {route === 'track' && <TrackScreen navigate={navigate} />}
      {route === 'select' && <SelectScreen navigate={navigate} />}

    </div>
  );
};

export default App;
// Zod Schema
export const Schema = {
    "commentary": "",
    "template": "nextjs-developer",
    "title": "",
    "description": "",
    "additional_dependencies": [
        "react-icons"
    ],
    "has_additional_dependencies": true,
    "install_dependencies_command": "npm install react-icons",
    "port": 3000,
    "file_path": "pages/index.tsx",
    "code": "<see code above>"
}