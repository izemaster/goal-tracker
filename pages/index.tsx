import { useState, useEffect, ReactNode } from 'react';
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
  imgUrl?: string;
  targetAmount: number;
  currentAmount: number;
}

interface SampleGoal {
  id: number;
  name: string;
  imgUrl?: string;
  defaultAmount: number;
}


interface Saving {
  goalId: number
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
  const goals : SampleGoal[] = [
    { id: 1, name: 'Private home', defaultAmount: 30000, imgUrl: 'https://stmodwenhomes.co.uk/wp-content/uploads/2022/10/ST5F1A1-400x400.jpg.webp' },
    { id: 2, name: 'College', defaultAmount: 50000, imgUrl: 'https://www.cohoclimate.com/wp-content/uploads/2022/09/colonnade-new-aerial-400x400.jpg' },
    { id: 3, name: 'Car', defaultAmount: 20000, imgUrl: 'https://mma.prnewswire.com/media/2389477/2024_Lucid_Air_GT_2.jpg' },
    { id: 4, name: 'Vacation', defaultAmount: 20003, imgUrl: 'https://res.cloudinary.com/enchanting/q_90,f_auto,c_lfill,g_auto,w_400,h_400/enchanting-web/2023/09/shutterstock_1938868960.jpg' },
    { id: 5, name: 'Ski resort', defaultAmount: 20000, imgUrl: 'https://www.kroeller.at/images/content/2048_mobile_0_0_4000_2667/400X400c/fileadmin/user_upload/Skigebiet-ZillertalArena-WildeKrimml.jpg' },
    { id: 6, name: 'Kindergarten', defaultAmount: 20000, imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfwhDL1_Ppg_bTyBxNpcTPjVJ8qZ3u7y1neg&s'},
    { id: 7, name: 'Wedding', defaultAmount: 20000, imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7cdzi9TB6yNPccfRDJON57IHUjEjQ2D93Aw&s'},
    { id: 8, name: 'Retirement', defaultAmount: 20000, imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYbJDmbYFQreuLeDcDtP-6J2sUtwyorm_dhg&s'},
  ];

  const [initSelect, setInitSelect] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedGoals, setSelectedGoals] = useState<Goal[]>([]);
  const [income, setIncome] = useState<Income[]>([]);
  const [savings, setSavings] = useState<Saving[]>([]);

  useEffect(() => {
    const savedGoals = localStorage.getItem('selectedGoals');
    if (savedGoals) {
      setSelectedGoals(JSON.parse(savedGoals));
    }
  }, []);

 const handleSelectGoal = (goalId: number) => {
    const goal = goals.find(g => g.id === goalId);
    if (goal) {
      setSelectedGoals(prev => {
        if (prev.some(g => g.id === goalId)) {
          return prev.filter(g => g.id !== goalId);
        } else {
          return [...prev, { ...goal, currentAmount: 0, targetAmount: goal.defaultAmount }];
        }
      });
    }
  };

  const handleModalSubmit = (data: { type: 'income' | 'saving'; amount: number; date: string; goalId: number|null }) => {
    const date = new Date(data.date);
    if (data.type === 'income') {
      setIncome(prev => [...prev, { amount: data.amount, date }]);
    } else {
      if (data.goalId !== null) {
        if (data.goalId !== null) {
          setSavings(prev => [...prev, { goalId: data.goalId as number, amount: data.amount, date }]);
        }
        const goal = selectedGoals.find(g => g.id === data.goalId);
        if (goal) {
          const updatedGoal = { ...goal, currentAmount: goal.currentAmount + data.amount };
          setSelectedGoals(prev => prev.map(g => (g.id === updatedGoal.id ? updatedGoal : g)));
        }
      }
      setModalOpen(false);
    };
  }

  const getMonthlyIncome = () => {
    const monthly: { [key: string]: number } = {};
    income.forEach((inc) => {
      const key = `${inc.date.getFullYear()}-${String(inc.date.getMonth() + 1).padStart(2, '0')}`;
      monthly[key] = (monthly[key] || 0) + inc.amount;
    });
    return monthly;
  };

  const getMonthlySavings = () => {
    const monthly: { [key: string]: number } = {};
    savings.forEach((sav) => {
      const key = `${sav.date.getFullYear()}-${String(sav.date.getMonth() + 1).padStart(2, '0')}`;
      monthly[key] = (monthly[key] || 0) + sav.amount;
    });
    return monthly;
  };

  const getMonthLabel = (key: string) => {
      const [year, month] = key.split('-');
      const date = new Date(Number(year), Number(month) - 1);
      return date.toLocaleString('en-US', { month: 'short' });
    };

  const handleContinue = () => {
    setInitSelect(false);
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const GoalCard = (props : { selected: boolean, title: string, fromPrice: string, goalId: number, goalImg: string}) => {
    const {selected, goalImg} = props
    const handleClick = (goalId :number) => {
      handleSelectGoal(goalId);
    };
    return (
      <div
      
      className={`
        
        ${selected ? 'bg-[#c7e0af]' : 'bg-gray-300 dark:bg-[#302f33]'}
        rounded-xl shadow-lg p-4
        flex-col items-center
        hover:shadow-xl transition-shadow
        cursor-pointer
      `}
    >
      <div className="rounded-xl overflow-hidden w-full mb-4">
        <img
          src={goalImg}
          alt=""
          className="object-cover w-full h-auto"
        />
      </div>
      <div className="flex w-full items-center justify-between">
        <div>
          <h2 className={`text-xl font-semibold ${selected ? 'text-black' : 'text-black dark:text-white'}`}>{props.title}</h2>
          <p className="text-slate-500">from {props.fromPrice}</p>
        </div>
        <button
          onClick={() => handleClick(props.goalId)}
          className="p-2 bg-white text-black rounded-lg transition-colors"
        >
          {selected ? <FaMinus /> : <FaPlus />}
        </button>
      </div>
    </div>
    );
  }

  const GoalCardProgress = (props : {current: number, target:number, title:string, goalImg: string}) => {
    
    const [selected, setSelected] = useState(false);
    return (
      <div className={`${selected ? 'border-2 border-[#c7e0af]' : 'border-2 border-transparent'} rounded-xl w-[350px] my-2`}>
        <div
        onClick={() => setSelected(!selected)}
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
              src={props.goalImg}
              alt=""
              className="object-cover h-auto"
            />
          </div>
          <div className='flex flex-col justify-center w-full'>
            <h2 className={`text-xl font-semibold ${selected ? 'text-black' : 'text-black dark:text-white'}`}>{props.title}</h2>
            <span className={`${selected ? 'text-black' : 'text-black dark:text-white'}`}>Indivual - Real Estate</span>
          </div>
          <div className='flex items-start mt-4 justify-end'>
            <FaChevronRight className={`${selected ? 'text-black' : 'text-black dark:text-white'}`}/>
          </div>
        </div>
        <ProgressBar
          percentage={props.current ? (props.current / props.target)  * 100 : 0}
          heightClass="h-2"
        />
        <div className={`flex w-full items-center justify-between ${selected ? 'text-black' : 'text-black dark:text-white'}`}>
          <span>{formatCurrency(props.current)}</span>
          <span>{formatCurrency(props.target)}</span>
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
    month: string;
    percentage: number;
  }

const MonthBar: React.FC<MonthBarProps> = ({ month, percentage}) => (
  <div className="w-24 bg-slate-400 dark:bg-gray-900 rounded-2xl overflow-hidden">
    <div
      className="h-12 pl-2 pt-2 flex text-white text-sm font-semibold"
      style={{
        backgroundImage:
          'repeating-linear-gradient(45deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 1px, transparent 1px, transparent 8px)',
      }}
    >
      {getMonthLabel(month) + '.'}
    </div>
    <div className="h-36 bg-slate-500 dark:bg-[#302f33] relative rounded-t-xl">
      <div
        className="absolute bottom-0 bg-purple-400 text-black text-xs font-bold px-2 py-1 transition-[width] duration-300 overflow-hidden whitespace-nowrap w-full rounded-t-xl"
        style={{ height: `${Math.max(0, Math.min(100, percentage))}%` }}
      >
        {percentage}%
      </div>
    </div>
  </div>
)

  const Header = (props: {onBack?: () => void, children?: ReactNode }) => {
    return (
      <header className="text-center mb-12">
        <div className='flex flex-row justify-between items-center mb-6'>
          <div className="flex justify-left items-center gap-3 mb-3  text-black  dark:text-white">
            <FaArrowLeft onClick={props.onBack}/>
            Back
          </div>
          <div>
            {props.children}
          </div>
        </div>
        
      </header>
    );
  }
  
  const Button = (props: {onClick : () => void, title: string}) => {
    return(
      <button
        onClick={props.onClick}
        className="px-4 py-2 w-full bg-[#bfa1e7] text-black font-bold rounded-full transition-colors"
      >
        {props.title}
      </button>
    )
  }

  const IconButton = (props: {onClick?: () => void , children : ReactNode}) => {
    return(
      <button
        onClick={props.onClick}
        className="p-2 bg-transparent text-black border-black dark:text-white dark:border-white border rounded-[100%] transition-colors"
      >
        {props.children}
      </button>
    )
  }

  const SearchButton = () => {
    return(
      <IconButton>
        <FaSearch/>
      </IconButton>
    )
  }

  const ImageCard = (props : {src: string, alt?:string, className: string}) => {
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

  const PlusButton = () => {
    return(
      <IconButton onClick={() => setModalOpen(true)}>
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

  const ModalForm = ({
  isOpen,
  onClose,
  onSubmit,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { type: 'income' | 'saving'; amount: number; date: string; goalId:number | null }) => void;
}) => {
  const [type, setType] = useState<'income' | 'saving'>('income');
  const [amount, setAmount] = useState('');
  const [goalId, setGoalId] = useState<number | null>(null);
  const [date, setDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !date) return;
    onSubmit({ type, amount: Number(amount), date, goalId });
    setAmount('');
    setDate('');
    setType('income');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white dark:bg-[#302f33] rounded-xl p-6 w-full max-w-xs shadow-lg">
        <h2 className="text-lg font-bold mb-4 text-black dark:text-white">Add Entry</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-black dark:text-white">Type</label>
            <select
              value={type}
              onChange={e => setType(e.target.value as 'income' | 'saving')}
              className="w-full rounded-md border px-2 py-1 text-black"
            >
              <option value="income">Income</option>
              <option value="saving">Saving</option>
            </select>
          </div>
          {
            type === 'saving' && (
              <div>
                <label className="block text-sm font-medium mb-1 text-black dark:text-white">Goal</label>
                <select
                  onChange={e => setGoalId(Number(e.target.value))}
                  className="w-full rounded-md border px-2 py-1 text-black"
                >
                  <option value="">Select Goal</option>
                  {selectedGoals.map(goal => (
                    <option key={goal.id} value={goal.id}>
                      {goal.name}
                    </option>
                  ))}
                </select>
              </div>
            )
          }
          <div>
            <label className="block text-sm font-medium mb-1 text-black dark:text-white">Amount</label>
            <input
              type="number"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              className="w-full rounded-md border px-2 py-1 text-black"
              min="0"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-black dark:text-white">Date</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="w-full rounded-md border px-2 py-1 text-black"
              required
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1 rounded-full bg-gray-200 text-black"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-3 py-1 rounded-full bg-[#bfa1e7] text-black font-bold"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
 
  const HomeScreen = () => {
    return (
      <>
        <Header />
        <StackedCards/>
        <div>
          <h1 className="text-4xl font-bold text-center text-black dark:text-white mb-6"><q>How soon can I buy a ...?</q></h1>
          <p className="text-lg text-center text-black dark:text-slate-300 mb-8">We&apos;ll analyze data from your linked accounts to se how you&apos;re doing and where can you go in the future.</p>
          
        </div>
        <div className='max-w-[400px] mx-auto mb-8'>
          <Button title="Analyze" onClick={() => setInitSelect(true)}/>
        </div>
      </>
    )
  }

  const SelectScreen = () => {
    return (
      <>
      <Header onBack={() => {setInitSelect(false); setSelectedGoals([])}}>
        <SearchButton/>
      </Header>
        <div className='flex flex-col items-start'>
          <h2 className="text-4xl font-bold text-center text-black dark:text-white mb-6">Select your goals</h2>
          <p className="text-lg text-gray-600 dark:text-slate-300 mb-8">
            Choose what you want to save, and we&apos;ll tell you when you can afford them.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
          {goals.map(goal => (
            <GoalCard
              key={goal.id}
              goalId={goal.id}
              selected={selectedGoals.some(g => g.id === goal.id)}
              title={goal.name}
              goalImg={goal.imgUrl || 'https://via.placeholder.com/150'}
              fromPrice={formatCurrency(goal.defaultAmount)}
            />
          ))}
        </div>
        { selectedGoals.length > 0 && (
          <div className='max-w-[400px] mx-auto mb-8'>
            <Button title="Continue" onClick={handleContinue}/>
          </div>)
        }
        
      </>
    )
  }

  const DashboardControls: React.FC = () => (
    <div className="flex flex-col items-end space-x-6">
      <select className="bg-white dark:bg-zinc-800 text-black dark:text-white text-sm rounded-full px-2 py-2">
        <option>Monthly</option>
        <option>Yearly</option>
      </select>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-1">
          <span className="inline-block w-2 h-2 bg-slate-500 dark:bg-[#302f33] rounded-full" />
          <span className="text-sm dark:text-white text-black">Income</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="inline-block w-2 h-2 bg-purple-400 rounded-full" />
          <span className="text-sm dark:text-text-white text-black">Saving</span>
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
          <h2 className="text-4xl font-bold text-black dark:text-white mb-6">{formatCurrency(totalSaving)}</h2>
        </div>
        <DashboardControls/>
      </div>
    )
  }

  const TrackScreen = () => {
    const monthlyIncome = getMonthlyIncome();
    const monthlySavings = getMonthlySavings();

    // Example: months to show (could be dynamic)
    const months = Array.from(
      new Set([...Object.keys(monthlyIncome), ...Object.keys(monthlySavings)])
    ).sort();

    return (
      <>
      <ModalForm isOpen={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleModalSubmit}></ModalForm>
      <Header onBack={() => setInitSelect(true)}>
        <PlusButton/>
      </Header>
      <div>
        <Summary/>
      </div>
      <div className='flex flex-row gap-2'>
        
        {months.map((monthKey) => {
          const totalIncome = monthlyIncome[monthKey] || 0;
          const totalSavings = monthlySavings[monthKey] || 0;
          const percentage = totalIncome > 0 ? Math.round((totalSavings / totalIncome) * 100) : 0;
          return (
            <MonthBar
              key={monthKey}
              month={monthKey}
              percentage={percentage}
            />
          );
        })}
      </div>
        <div className='flex flex-row justify-between items-center mb-6'>
          <span>Goals</span>
          <FaSlidersH/>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mb-8">
        {selectedGoals.map(goal => (
          <GoalCardProgress
            key={goal.id}
            title={goal.name}
            goalImg={goal.imgUrl || 'https://via.placeholder.com/150'}
            current={goal.currentAmount}
            target={goal.targetAmount}
          />
        ))}
      </div>
      </>
    )
  }



  return (
    
    <div className={`min-h-screen bg-slate-100 dark:bg-black from-slate-50 to-slate-100 p-6 ${outfit.variable} font-sans`}>
      {initSelect && <SelectScreen />}
      {selectedGoals.length > 0 && !initSelect && <TrackScreen/>}
      {selectedGoals.length == 0 && !initSelect  && <HomeScreen/>}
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