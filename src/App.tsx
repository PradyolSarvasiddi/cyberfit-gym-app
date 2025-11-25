import { useState, useEffect, useRef } from 'react';
import { supabase } from './supabase';
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { Menu, X, User, Monitor, Dumbbell, Folder, ArrowRight, CheckCircle, Calendar, CreditCard, LogOut, ShieldCheck, ArrowLeft, Loader2, LayoutDashboard, ChevronRight, Activity, Zap, Play, Info, Utensils, Flame, Leaf, Droplet, ShoppingBag, Phone, MapPin, Mail, ExternalLink, MessageSquare, Send, Settings, Save, Trophy, Gem, Crown, Users, RefreshCw, AlertTriangle } from 'lucide-react';

// --- 1. DATABASES ---

const SUBSCRIPTION_PLANS = [
  { id: '1M', name: 'IRON TIER (1 Month)', price: '₹ 2,000', duration: 1, color: 'border-gray-400 text-gray-200', icon: Dumbbell, desc: 'Standard Access' },
  { id: '3M', name: 'STEEL TIER (3 Months)', price: '₹ 5,400', duration: 3, color: 'border-blue-400 text-blue-400', icon: ShieldCheck, desc: 'Save ₹600 • Quarterly' },
  { id: '6M', name: 'TITANIUM TIER (6 Months)', price: '₹ 10,000', duration: 6, color: 'border-purple-400 text-purple-400', icon: Gem, desc: 'Save ₹2,000 • Semi-Annual' },
  { id: '1Y', name: 'CYBER TIER (1 Year)', price: '₹ 18,000', duration: 12, color: 'border-cyan-400 text-cyan-400', icon: Crown, desc: 'Save ₹6,000 • Best Value' }
];

const PRODUCTS_DB = [
  { name: "Whey Protein Isolate", price: "$59.99", img: "https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=800&q=80", link: "https://www.amazon.com/s?k=whey+protein+isolate" },
  { name: "Pure Creatine Monohydrate", price: "$29.99", img: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=800&q=80", link: "https://www.amazon.com/s?k=creatine+monohydrate" },
  { name: "High-Stim Pre-Workout", price: "$39.99", img: "https://plus.unsplash.com/premium_photo-1675793715030-0584c8ec4a13?auto=format&fit=crop&w=800&q=80", link: "https://www.amazon.com/s?k=pre+workout+powder" },
  { name: "CyberFit Smart Bottle", price: "$24.99", img: "https://images.unsplash.com/photo-1602143407151-11115cd4e69b?auto=format&fit=crop&w=800&q=80", link: "https://www.amazon.com/s?k=smart+water+bottle" },
  { name: "Grip Control Gloves", price: "$19.99", img: "https://images.unsplash.com/photo-1620188467120-5042ed1eb5da?auto=format&fit=crop&w=800&q=80", link: "https://www.amazon.com/s?k=gym+gloves" },
  { name: "Lifting Straps Pro", price: "$14.99", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80", link: "https://www.amazon.com/s?k=lifting+straps" },
];

const WORKOUT_DB: any = {
  CHEST: [
    { name: "Barbell Bench Press", sets: "4", reps: "8-12", diff: "HARD", color: "text-red-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-working-out-on-a-bench-press-123-large.mp4", instructions: "Lie on bench. Lower bar to mid-chest. Press back up explosively. Keep elbows tucked at 45 degrees." },
    { name: "Incline Dumbbell Press", sets: "3", reps: "10-12", diff: "MED", color: "text-yellow-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-exercising-chest-with-dumbbells-122-large.mp4", instructions: "Set bench to 30-degree incline. Press dumbbells overhead, converging at the top without clanking." },
    { name: "Cable Flys", sets: "3", reps: "15-20", diff: "EASY", color: "text-green-400", video: "https://assets.mixkit.co/videos/preview/mixkit-athlete-working-out-his-pecs-on-a-machine-126-large.mp4", instructions: "Set cables high. Step forward, slight lean. Bring handles together in front of waist, squeezing chest." },
    { name: "Weighted Dips", sets: "3", reps: "8-12", diff: "HARD", color: "text-red-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-dips-exercise-in-a-park-4692-large.mp4", instructions: "Lean forward to target chest. Lower until shoulders are below elbows. Push back to lockout." },
    { name: "Pec Deck Machine", sets: "3", reps: "15-20", diff: "EASY", color: "text-green-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-training-pectorals-at-the-gym-227-large.mp4", instructions: "Keep elbows high and in line with shoulders. Squeeze pads together in the center, pause for 1 second." },
    { name: "Decline Push-Ups", sets: "3", reps: "Failure", diff: "MED", color: "text-yellow-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-push-ups-in-a-gym-225-large.mp4", instructions: "Feet elevated on a bench. Keep body straight. Lower chest to floor. Targets upper chest and shoulders." }
  ],
  BACK: [
    { name: "Deadlifts", sets: "4", reps: "5-8", diff: "HARD", color: "text-red-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-training-with-a-barbell-in-a-gym-224-large.mp4", instructions: "Hinge at hips, keep back flat. Drive through heels to stand up straight. Engage lats to keep bar close." },
    { name: "Weighted Pull-Ups", sets: "3", reps: "6-10", diff: "HARD", color: "text-red-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-pull-ups-on-a-bar-at-the-gym-228-large.mp4", instructions: "Attach weight. Pull chest to bar, driving elbows down and back. Full extension at bottom." },
    { name: "Barbell Rows", sets: "3", reps: "8-12", diff: "MED", color: "text-yellow-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-rowing-exercises-in-a-gym-229-large.mp4", instructions: "Straddle bar, flat back at 45 degrees. Pull weight to chest, squeezing shoulder blades together." },
    { name: "Lat Pulldowns", sets: "3", reps: "12-15", diff: "EASY", color: "text-green-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-exercising-on-a-lat-pulldown-machine-230-large.mp4", instructions: "Wide grip. Pull bar to upper chest, leaning back slightly. Focus on driving elbows down." },
    { name: "Seated Cable Rows", sets: "3", reps: "12-15", diff: "MED", color: "text-yellow-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-rows-on-a-machine-231-large.mp4", instructions: "Keep torso upright. Pull handle to stomach, retracting scapula. Don't let lower back round forward." },
    { name: "Single Arm Row", sets: "3", reps: "15-20", diff: "EASY", color: "text-green-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-dumbbell-rows-on-a-bench-232-large.mp4", instructions: "Knee and hand on bench. Pull dumbbell to hip pocket, keeping elbow close to body." }
  ],
  LEGS: [
    { name: "Barbell Back Squat", sets: "4", reps: "6-10", diff: "HARD", color: "text-red-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-squatting-with-a-barbell-in-a-gym-233-large.mp4", instructions: "Break at hips and knees simultaneously. Keep chest up. Squat to parallel or deeper. Drive up." },
    { name: "Leg Press", sets: "3", reps: "12-15", diff: "MED", color: "text-yellow-400", video: "https://assets.mixkit.co/videos/preview/mixkit-woman-exercising-on-a-leg-press-machine-234-large.mp4", instructions: "Lower weight until knees are 90 degrees. Push through whole foot. Don't lock knees." },
    { name: "Romanian Deadlift (RDL)", sets: "3", reps: "10-12", diff: "MED", color: "text-yellow-400", video: "https://assets.mixkit.co/videos/preview/mixkit-woman-doing-deadlifts-with-a-barbell-235-large.mp4", instructions: "Slight knee bend. Push hips BACK until stretch in hamstrings. Keep bar close to legs. Back flat." },
    { name: "Bulgarian Split Squat", sets: "3", reps: "12-15", diff: "HARD", color: "text-red-400", video: "https://assets.mixkit.co/videos/preview/mixkit-woman-doing-lunges-with-dumbbells-236-large.mp4", instructions: "Rear foot elevated. Drop back knee to floor. Keep torso upright." },
    { name: "Leg Extensions", sets: "3", reps: "15-20", diff: "EASY", color: "text-green-400", video: "https://assets.mixkit.co/videos/preview/mixkit-woman-exercising-on-a-leg-extension-machine-237-large.mp4", instructions: "Kick up explosively. Squeeze quads hard at the top. Lower slowly." },
    { name: "Calf Raises", sets: "4", reps: "20-25", diff: "EASY", color: "text-green-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-calf-raises-on-a-machine-238-large.mp4", instructions: "Full stretch at bottom. Squeeze hard at top. Don't bounce." }
  ],
  ARMS: [
    { name: "Barbell Curls", sets: "3", reps: "8-12", diff: "MED", color: "text-yellow-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-bicep-curls-with-a-barbell-239-large.mp4", instructions: "Keep elbows pinned to sides. Curl bar to chest without swinging torso. Squeeze biceps." },
    { name: "Skullcrushers", sets: "3", reps: "10-12", diff: "MED", color: "text-yellow-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-tricep-extensions-with-a-barbell-240-large.mp4", instructions: "Lie on bench. Lower EZ bar to forehead by bending elbows. Keep upper arms stationary." },
    { name: "Hammer Curls", sets: "3", reps: "12-15", diff: "EASY", color: "text-green-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-hammer-curls-with-dumbbells-241-large.mp4", instructions: "Palms facing each other. Curl dumbbells. Targets biceps and forearms." },
    { name: "Tricep Pushdowns", sets: "3", reps: "15-20", diff: "EASY", color: "text-green-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-tricep-pushdowns-on-a-machine-242-large.mp4", instructions: "Spread rope apart at the bottom, squeezing triceps hard. Keep elbows tucked." },
    { name: "Incline DB Curls", sets: "3", reps: "12-15", diff: "MED", color: "text-yellow-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-bicep-curls-on-an-incline-bench-243-large.mp4", instructions: "Lay back on incline bench. Let arms hang fully. Curl up with deep stretch at bottom." },
    { name: "Overhead Ext", sets: "3", reps: "12-15", diff: "MED", color: "text-yellow-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-overhead-tricep-extensions-with-dumbbells-244-large.mp4", instructions: "Keep elbows high and close to head. Lower dumbbell behind head for stretch." }
  ],
  SHOULDERS: [
    { name: "Overhead Press", sets: "4", reps: "6-10", diff: "HARD", color: "text-red-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-overhead-press-with-a-barbell-245-large.mp4", instructions: "Stand tall, core tight. Press bar vertically, moving head through at the top. Don't arch back." },
    { name: "DB Lateral Raises", sets: "4", reps: "15-20", diff: "MED", color: "text-yellow-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-lateral-raises-with-dumbbells-246-large.mp4", instructions: "Slight lean forward. Raise weights to sides with elbows slightly bent. Lead with pinkies." },
    { name: "Face Pulls", sets: "3", reps: "15-20", diff: "EASY", color: "text-green-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-face-pulls-on-a-machine-247-large.mp4", instructions: "Pull rope to forehead, externally rotating shoulders. Squeeze rear delts and upper back." },
    { name: "Arnold Press", sets: "3", reps: "10-12", diff: "MED", color: "text-yellow-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-arnold-press-with-dumbbells-248-large.mp4", instructions: "Start palms facing you. Rotate palms out as you press overhead." },
    { name: "Rear Delt Flys", sets: "3", reps: "15-20", diff: "EASY", color: "text-green-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-rear-delt-flys-on-a-machine-249-large.mp4", instructions: "Keep arms straight. Push handles back using rear shoulders, not back muscles." },
    { name: "Front Plate Raise", sets: "3", reps: "12-15", diff: "EASY", color: "text-green-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-front-raises-with-a-plate-250-large.mp4", instructions: "Hold plate on sides. Raise to eye level under control. Do not swing." }
  ],
  CORE: [
    { name: "Leg Raises", sets: "3", reps: "10-15", diff: "HARD", color: "text-red-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-hanging-leg-raises-251-large.mp4", instructions: "Hang from bar. Raise legs to L-sit. Control the swing." },
    { name: "Cable Crunches", sets: "4", reps: "15-20", diff: "MED", color: "text-yellow-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-cable-crunches-252-large.mp4", instructions: "Kneel below high pulley. Crunch down, bringing elbows to knees. Round the back." },
    { name: "Plank", sets: "3", reps: "60s+", diff: "MED", color: "text-yellow-400", video: "https://assets.mixkit.co/videos/preview/mixkit-woman-doing-a-plank-exercise-253-large.mp4", instructions: "Straight line from head to heels. Brace core. Don't let hips sag." },
    { name: "Ab Rollouts", sets: "3", reps: "10-15", diff: "HARD", color: "text-red-400", video: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-ab-wheel-rollouts-254-large.mp4", instructions: "Roll out far as possible. Pull back with abs not hips." },
    { name: "Russian Twists", sets: "3", reps: "20", diff: "EASY", color: "text-green-400", video: "https://assets.mixkit.co/videos/preview/mixkit-woman-doing-russian-twists-255-large.mp4", instructions: "Twist torso side to side. Touch floor. Feet elevated." },
    { name: "Mtn Climbers", sets: "3", reps: "30s", diff: "EASY", color: "text-green-400", video: "https://assets.mixkit.co/videos/preview/mixkit-woman-doing-mountain-climbers-256-large.mp4", instructions: "High plank. Drive knees to chest rapidly. Hips low." }
  ]
};

const WEEKLY_MEAL_DB: any = {
  BULK: {
    desc: "Hypertrophy Focus (3000+ Cal)",
    color: "text-orange-400",
    days: [
      { day: "Monday", meals: "Oats & Whey, Steak & Rice, Salmon & Potatoes", cals: 3200, protein: "210g" },
      { day: "Tuesday", meals: "6 Eggs & Toast, Chicken Pasta, Beef Burritos", cals: 3150, protein: "205g" },
      { day: "Wednesday", meals: "Mass Gainer Shake, Turkey Burger, Tuna Pasta", cals: 3300, protein: "220g" },
      { day: "Thursday", meals: "Pancakes, Ground Beef & Rice, Greek Yogurt Bowl", cals: 3100, protein: "200g" },
      { day: "Friday", meals: "Oatmeal, Steak Sandwich, Chicken Curry", cals: 3250, protein: "215g" },
      { day: "Saturday", meals: "Cheat Meal (Burger), Whey Shake, Salmon", cals: 3500, protein: "190g" },
      { day: "Sunday", meals: "Bagels & Cream Cheese, Roast Beef, Cottage Cheese", cals: 3100, protein: "200g" },
    ]
  },
  CUT: {
    desc: "Fat Loss Focus (2000 Cal)",
    color: "text-cyan-400",
    days: [
      { day: "Monday", meals: "Egg Whites, Grilled Chicken Salad, White Fish", cals: 1900, protein: "180g" },
      { day: "Tuesday", meals: "Greek Yogurt, Tuna Salad, Turkey Breast", cals: 1950, protein: "185g" },
      { day: "Wednesday", meals: "Protein Shake, Shrimp Stir-fry, Cottage Cheese", cals: 1850, protein: "190g" },
      { day: "Thursday", meals: "Oatmeal (Water), Chicken Wrap (Low Carb), Cod", cals: 1900, protein: "180g" },
      { day: "Friday", meals: "Scrambled Egg Whites, Lean Beef & Greens, Casein", cals: 2000, protein: "200g" },
      { day: "Saturday", meals: "Protein Pancakes, Sashimi, Chicken Breast", cals: 2100, protein: "190g" },
      { day: "Sunday", meals: "Fasting AM, Turkey Meatballs, Green Salad", cals: 1800, protein: "175g" },
    ]
  },
  LEAN: {
    desc: "Recomp Focus (2500 Cal)",
    color: "text-green-400",
    days: [
      { day: "Monday", meals: "Avocado Toast, Salmon Bowl, Chicken Thighs", cals: 2500, protein: "190g" },
      { day: "Tuesday", meals: "Oats & Berries, Turkey Wrap, Lean Steak", cals: 2450, protein: "185g" },
      { day: "Wednesday", meals: "Eggs & Fruit, Tuna Sandwich, Greek Yogurt", cals: 2550, protein: "200g" },
      { day: "Thursday", meals: "Smoothie Bowl, Chicken & Quinoa, Beef Stir-fry", cals: 2500, protein: "190g" },
      { day: "Friday", meals: "Protein Waffles, White Fish & Rice, Turkey", cals: 2400, protein: "185g" },
      { day: "Saturday", meals: "Sushi Roll, Chicken Salad, Protein Bar", cals: 2600, protein: "180g" },
      { day: "Sunday", meals: "Omelette, Roast Chicken, Sweet Potato", cals: 2500, protein: "190g" },
    ]
  }
};

const DIET_DB: any = {
  BULK: { title: "HYPERTROPHY PROTOCOL (BULK)", desc: "High calorie surplus.", color: "text-orange-400", border: "border-orange-500", icon: Flame, foods: WEEKLY_MEAL_DB.BULK.days },
  CUT: { title: "DEFICIT PROTOCOL (CUT)", desc: "Caloric deficit.", color: "text-cyan-400", border: "border-cyan-500", icon: Droplet, foods: WEEKLY_MEAL_DB.CUT.days },
  LEAN: { title: "RECOMP PROTOCOL (LEAN)", desc: "Balanced macros.", color: "text-green-400", border: "border-green-500", icon: Leaf, foods: WEEKLY_MEAL_DB.LEAN.days }
};

// --- 2. COMPONENTS ---

const ChatWidget = ({ onNavigate }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [chatLog, setChatLog] = useState<{from: 'bot'|'user', text: string}[]>([
    { from: 'bot', text: "Greetings. I am the CyberFit AI. How can I assist your training today?" }
  ]);
  const chatEndRef = useRef<any>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatLog]);

  const handleSend = (e: any) => {
    e.preventDefault();
    if(!msg.trim()) return;
    
    setChatLog(prev => [...prev, { from: 'user', text: msg }]);
    const userText = msg.toLowerCase();
    setMsg("");

    setTimeout(() => {
      let response = "I am limited to fitness data. Please ask about training, diet, or membership.";
      if (userText.includes('hi') || userText.includes('hello')) response = "System Online. Ready for queries.";
      else if (userText.includes('price') || userText.includes('cost') || userText.includes('join')) response = "Membership starts at ₹2000/month. Sign up today for early access.";
      else if (userText.includes('chest')) response = "For chest mass, I recommend the Heavy Barbell Bench Press followed by Incline Dumbbell Press. View the Training Protocol for details.";
      else if (userText.includes('back')) response = "Deadlifts are essential for back thickness. Combine with Weighted Pull-ups.";
      else if (userText.includes('leg') || userText.includes('squat')) response = "Never skip leg day. Squats and Lunges are mandatory.";
      else if (userText.includes('diet') || userText.includes('food') || userText.includes('eat') || userText.includes('bulk') || userText.includes('cut')) response = "Nutrition is 70% of the equation. Access the Nutrition Matrix in your Dashboard for Bulking and Cutting meal plans.";
      else if (userText.includes('gym')) response = "CyberFit is the premier facility for bio-hacking and strength training.";
      setChatLog(prev => [...prev, { from: 'bot', text: response }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-80 h-96 bg-gray-900/90 border border-cyan-500/50 backdrop-blur-xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300">
          <div className="p-4 bg-cyan-900/20 border-b border-cyan-500/30 flex justify-between items-center">
            <span className="text-cyan-400 font-bold text-sm flex items-center gap-2"><Monitor className="w-4 h-4" /> AI COACH ONLINE</span>
            <button onClick={() => setIsOpen(false)}><X className="w-4 h-4 text-gray-400 hover:text-white" /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
            {chatLog.map((c, i) => (
              <div key={i} className={`flex ${c.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] text-xs p-3 rounded-xl ${c.from === 'user' ? 'bg-cyan-600 text-white rounded-br-none' : 'bg-gray-800 text-gray-300 border border-white/10 rounded-bl-none'}`}>
                  {c.text}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
          <form onSubmit={handleSend} className="p-3 bg-black/40 border-t border-white/10 flex gap-2">
            <input value={msg} onChange={e => setMsg(e.target.value)} placeholder="Ask about workout..." className="flex-1 bg-transparent text-white text-sm focus:outline-none px-2" />
            <button type="submit" className="p-2 bg-cyan-500/20 rounded-full text-cyan-400 hover:bg-cyan-500 hover:text-black transition-all"><Send className="w-4 h-4" /></button>
          </form>
        </div>
      )}
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.6)] hover:scale-110 transition-transform"
      >
        {isOpen ? <X className="w-6 h-6 text-white" /> : <MessageSquare className="w-6 h-6 text-white" />}
      </button>
    </div>
  );
};

const ExerciseModal = ({ ex, onClose }: any) => {
  if (!ex) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-lg bg-gray-900 border-2 border-cyan-500/50 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.3)] flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-4 border-b border-white/10 bg-black/50 shrink-0"><h3 className="text-xl font-bold text-white flex items-center gap-2"><Activity className="w-5 h-5 text-cyan-400" /> {ex.name}</h3><button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-all"><X className="w-6 h-6 text-gray-400 hover:text-white" /></button></div>
        <div className="overflow-y-auto p-6 space-y-6 custom-scrollbar">
          <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-lg bg-black h-64 group"><video src={ex.video} autoPlay loop muted playsInline className="w-full h-full object-cover opacity-90" /><div className="absolute bottom-4 left-4 z-20"><span className={`text-xs font-bold px-2 py-1 rounded bg-black/60 backdrop-blur-md ${ex.color} border border-current`}>{ex.diff}</span></div></div>
          <div className="grid grid-cols-2 gap-4"><div className="bg-black/40 p-3 rounded-xl border border-white/5 text-center"><p className="text-xs text-gray-500 mb-1 font-mono">SETS</p><p className="text-2xl font-bold text-white">{ex.sets}</p></div><div className="bg-black/40 p-3 rounded-xl border border-white/5 text-center"><p className="text-xs text-gray-500 mb-1 font-mono">REPS</p><p className="text-2xl font-bold text-white">{ex.reps}</p></div></div>
          <div className="bg-cyan-900/10 p-4 rounded-xl border border-cyan-500/20"><h4 className="text-sm font-bold text-cyan-400 mb-2 flex items-center gap-2"><Zap className="w-4 h-4" /> INSTRUCTIONS</h4><p className="text-gray-300 text-sm leading-relaxed">{ex.instructions}</p></div>
        </div>
      </div>
    </div>
  );
};

const TrainingModule = () => {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const [selectedExercise, setSelectedExercise] = useState<any>(null);
  if (activeGroup) {
    return (<><div className="bg-gray-900/50 border border-white/10 rounded-2xl p-6 animate-in fade-in slide-in-from-right duration-300"><div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10"><h2 className="text-2xl font-bold text-cyan-400 tracking-wider">{activeGroup} PROTOCOLS</h2><button onClick={() => setActiveGroup(null)} className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all text-sm font-bold text-gray-300 hover:text-white"><ArrowLeft className="w-4 h-4" /> GO BACK</button></div><div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto custom-scrollbar pr-2">{WORKOUT_DB[activeGroup].map((ex: any, i: number) => (<div key={i} onClick={() => setSelectedExercise(ex)} className="flex items-center justify-between p-4 bg-black/40 border border-white/5 rounded-xl hover:border-cyan-500/30 transition-all cursor-pointer hover:bg-white/5 group"><div className="flex items-center gap-4"><div><h4 className="font-bold text-white group-hover:text-cyan-400 transition-colors">{ex.name}</h4><p className="text-xs text-gray-500 mt-1 font-mono">{ex.sets} Sets • {ex.reps} Reps</p></div></div><div className={`text-xs font-mono font-bold px-2 py-1 rounded bg-white/5 ${ex.color}`}>{ex.diff}</div></div>))}</div></div><ExerciseModal ex={selectedExercise} onClose={() => setSelectedExercise(null)} /></>);
  }
  return (<div className="grid grid-cols-2 md:grid-cols-3 gap-4">{Object.keys(WORKOUT_DB).map((group) => (<button key={group} onClick={() => setActiveGroup(group)} className="group relative h-32 bg-gray-900/50 border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all"><div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div><div className="absolute inset-0 flex flex-col items-center justify-center"><Dumbbell className="w-8 h-8 text-gray-600 group-hover:text-cyan-400 group-hover:scale-110 transition-all duration-300 mb-2" /><span className="font-bold text-gray-400 group-hover:text-white tracking-widest text-sm">{group}</span></div></button>))}</div>);
};

const SettingsView = ({ user, onBack, onSave }: any) => {
  const [selectedGoal, setSelectedGoal] = useState(user.goal || 'BULK');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.from('members').update({ goal: selectedGoal }).eq('id', user.id);
      if (error) throw error;
      const updatedUser = { ...user, goal: selectedGoal };
      onSave(updatedUser);
      alert("Goal Updated!");
    } catch (error) { alert("Error saving goal."); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen pt-28 px-4 pb-12 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-gray-900/80 border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl">
        <div className="flex items-center justify-between mb-8"><h2 className="text-2xl font-bold text-white flex items-center gap-2"><Settings className="w-6 h-6 text-cyan-400" /> PROFILE SETTINGS</h2><button onClick={onBack}><X className="w-6 h-6 text-gray-400 hover:text-white" /></button></div>
        <div className="space-y-6">
          <div><label className="block text-sm font-mono text-gray-400 mb-4">SELECT YOUR PRIMARY GOAL</label><div className="grid grid-cols-1 md:grid-cols-3 gap-4">{Object.keys(WEEKLY_MEAL_DB).map((key) => (<button key={key} onClick={() => setSelectedGoal(key)} className={`p-4 rounded-xl border transition-all ${selectedGoal === key ? `bg-white/10 border-${WEEKLY_MEAL_DB[key].color.split('-')[1]}-400 text-white` : 'bg-black/40 border-white/5 text-gray-500 hover:bg-white/5'}`}><span className={`block text-lg font-bold ${WEEKLY_MEAL_DB[key].color}`}>{key}</span><span className="text-xs">{WEEKLY_MEAL_DB[key].desc.split('(')[0]}</span></button>))}</div></div>
          <button onClick={handleSave} disabled={loading} className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all">{loading ? <Loader2 className="animate-spin" /> : <><Save className="w-5 h-5" /> SAVE PROFILE</>}</button>
        </div>
      </div>
    </div>
  );
};

const WeeklyDietView = ({ user, onBack, onChangeGoal }: any) => {
  const goal = user.goal || 'BULK'; // Default to BULK if not set
  const plan = WEEKLY_MEAL_DB[goal];

  return (
    <div className="bg-gray-900/50 border border-white/10 rounded-2xl p-6 animate-in fade-in slide-in-from-right duration-300">
      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4 border-b border-white/10 pb-4">
        <div><h2 className={`text-2xl font-bold ${plan.color}`}>{plan.desc}</h2><p className="text-gray-400 text-xs">Customized Protocol for {user.full_name}</p></div>
        <button onClick={onChangeGoal} className="text-xs bg-white/5 hover:bg-white/10 px-3 py-1 rounded border border-white/10 text-gray-300 transition-all">CHANGE GOAL</button>
      </div>
      <div className="grid gap-3">
        {plan.days.map((d: any, i: number) => (
          <div key={i} className="bg-black/40 border border-white/5 p-4 rounded-xl flex flex-col md:flex-row items-center justify-between hover:border-white/20 transition-all">
            <div className="flex items-center gap-4 mb-2 md:mb-0 w-full md:w-auto"><div className={`w-10 h-10 rounded-full bg-white/5 flex items-center justify-center font-bold text-white border border-white/10 text-xs`}>{d.day.substring(0,3)}</div><div><h4 className="text-white font-bold text-sm">{d.day}</h4><p className="text-gray-500 text-xs">{d.meals}</p></div></div>
            <div className="flex gap-2 text-xs font-mono"><span className={`${plan.color} bg-white/5 px-2 py-1 rounded`}>{d.protein} PRO</span><span className="text-white bg-white/5 px-2 py-1 rounded">{d.cals} KCAL</span></div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- NEW PRICING VIEW ---
const PricingView = ({ onBack, onSelectPlan }: any) => {
  return (
    <div className="min-h-screen pt-28 px-4 pb-12 max-w-7xl mx-auto flex flex-col items-center">
      <div className="w-full mb-8 flex justify-start"><button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"><ArrowLeft className="w-5 h-5" /> Back to Home</button></div>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">MEMBERSHIP <span className="text-cyan-400">TIERS</span></h2>
        <p className="text-gray-400 max-w-2xl">Unlock your full potential with our flexible access plans. No hidden fees. Cancel anytime.</p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {SUBSCRIPTION_PLANS.map((plan) => (
          <div key={plan.id} className={`relative bg-gray-900/80 border ${plan.color.split(' ')[0]} rounded-2xl p-6 hover:scale-105 transition-transform duration-300 flex flex-col`}>
            {/* Icon & Title */}
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2 rounded-lg bg-white/5 ${plan.color.split(' ')[1]}`}><plan.icon className="w-6 h-6" /></div>
              <h3 className={`text-lg font-bold ${plan.color.split(' ')[1]}`}>{plan.name.split(' (')[0]}</h3>
            </div>
            
            {/* Price */}
            <div className="mb-6">
              <p className="text-3xl font-bold text-white">{plan.price}</p>
              <p className="text-xs text-gray-500">{plan.name.match(/\(([^)]+)\)/)[1]}</p>
            </div>
            
            {/* Features List (Dummy for UI) */}
            <ul className="space-y-3 mb-8 flex-1">
              {['24/7 Access', 'Locker Room', 'Free WiFi', plan.duration > 1 ? 'Guest Pass' : null, plan.duration > 3 ? '1 PT Session' : null, plan.duration > 6 ? 'Diet Plan' : null].filter(Boolean).map((feat: any, i) => (
                <li key={i} className="flex items-center gap-2 text-xs text-gray-300"><CheckCircle className="w-3 h-3 text-green-400" /> {feat}</li>
              ))}
            </ul>
            
            {/* Action Button */}
            <button 
              onClick={() => onSelectPlan(plan.id)}
              className={`w-full py-3 rounded-xl font-bold text-sm transition-all bg-white/5 hover:bg-white/10 border border-white/10 text-white flex items-center justify-center gap-2 group`}
            >
              SELECT PLAN <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            {/* Savings Badge */}
            {plan.desc.includes('Save') && (
              <div className="absolute -top-3 right-4 bg-green-500 text-black text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide">
                {plan.desc.split('•')[0]}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// --- PRODUCTS VIEW (NEW) ---
const ProductsView = ({ onBack }: any) => (
  <div className="min-h-screen pt-28 px-4 pb-12 max-w-7xl mx-auto">
    <div className="mb-8">
      <button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
        <ArrowLeft className="w-5 h-5" /> Back to Home
      </button>
    </div>

    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-white mb-4">CYBER <span className="text-cyan-400">ARMORY</span></h2>
      <p className="text-gray-400">Premium fuel and gear for your upgrades.</p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {PRODUCTS_DB.map((product, i) => (
        <div key={i} className="bg-gray-900/50 border border-white/10 rounded-2xl overflow-hidden group hover:border-cyan-500/50 transition-all">
          <div className="h-48 overflow-hidden relative">
            <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-bold text-cyan-400">{product.price}</span>
            </div>
            <a 
              href={product.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full text-center bg-white/5 hover:bg-cyan-600 hover:text-white border border-white/10 text-gray-300 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" /> BUY ON AMAZON
            </a>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// --- CONTACT VIEW (NEW) ---
const ContactView = ({ onBack }: any) => (
  <div className="min-h-screen pt-28 px-4 pb-12 flex items-center justify-center">
    <div className="w-full max-w-2xl bg-gray-900/80 border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl relative">
      <button onClick={onBack} className="absolute top-4 left-4 p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all">
        <ArrowLeft className="w-5 h-5" />
      </button>
      
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2 tracking-wider">CONTACT <span className="text-cyan-400">HQ</span></h2>
        <p className="text-gray-400">Get in touch with the CyberFit facility.</p>
      </div>

      <div className="space-y-6">
        <div className="flex items-center gap-4 p-4 bg-black/40 rounded-xl border border-white/5 hover:border-cyan-500/30 transition-all">
          <div className="p-3 bg-cyan-500/10 rounded-full text-cyan-400"><MapPin className="w-6 h-6" /></div>
          <div>
            <h4 className="text-white font-bold">CYBERFIT MAIN FACILITY</h4>
            <p className="text-gray-400 text-sm">Tech Hub District, Sector 7, Cyber City</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 bg-black/40 rounded-xl border border-white/5 hover:border-purple-500/30 transition-all">
          <div className="p-3 bg-purple-500/10 rounded-full text-purple-400"><Phone className="w-6 h-6" /></div>
          <div>
            <h4 className="text-white font-bold">HELPLINE</h4>
            <p className="text-gray-400 text-sm">+1 (555) 012-3456</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 bg-black/40 rounded-xl border border-white/5 hover:border-pink-500/30 transition-all">
          <div className="p-3 bg-pink-500/10 rounded-full text-pink-400"><Mail className="w-6 h-6" /></div>
          <div>
            <h4 className="text-white font-bold">EMAIL SUPPORT</h4>
            <p className="text-gray-400 text-sm">support@cyberfit.ai</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- NEW ADMIN DASHBOARD ---
const AdminDashboard = ({ onLogout, onBack }: any) => {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('members').select('*');
    if (!error && data) setMembers(data);
    setLoading(false);
  };

  const handleMarkPaid = async (id: string) => {
    const today = new Date();
    const nextMonth = new Date(new Date().setMonth(today.getMonth() + 1)).toDateString();
    const { error } = await supabase.from('members').update({ next_due: nextMonth }).eq('id', id);
    if (!error) {
      alert("Member marked as PAID.");
      fetchMembers(); // Refresh list
    }
  };

  return (
    <div className="min-h-screen pt-28 px-4 pb-12 max-w-7xl mx-auto">
      <div className="mb-8"><button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"><ArrowLeft className="w-5 h-5" /> Back to Home</button></div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3"><ShieldCheck className="w-8 h-8 text-red-500" /> ADMIN COMMAND</h1>
        <button onClick={onLogout} className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-all"><LogOut className="w-4 h-4" /> LOGOUT</button>
      </div>

      <div className="bg-gray-900/50 border border-white/10 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
          <h3 className="text-xl font-bold text-white">MEMBER DATABASE</h3>
          <button onClick={fetchMembers} className="p-2 bg-white/5 rounded-full hover:bg-white/10"><RefreshCw className="w-4 h-4 text-gray-400" /></button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-black/40 text-gray-400 text-xs font-mono uppercase">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Plan</th>
                <th className="p-4">Join Date</th>
                <th className="p-4">Next Due</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-300">
              {loading ? <tr><td colSpan={6} className="p-8 text-center">Loading Database...</td></tr> : members.map((m) => {
                const isOverdue = new Date(m.next_due) < new Date();
                return (
                  <tr key={m.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="p-4 font-bold text-white">{m.full_name}</td>
                    <td className="p-4"><span className="bg-white/5 px-2 py-1 rounded text-xs">{m.plan_name || 'Standard'}</span></td>
                    <td className="p-4">{m.join_date}</td>
                    <td className={`p-4 font-mono ${isOverdue ? 'text-red-400 font-bold' : 'text-green-400'}`}>{m.next_due}</td>
                    <td className="p-4">
                      {isOverdue ? 
                        <span className="flex items-center gap-1 text-red-400 text-xs bg-red-500/10 px-2 py-1 rounded"><AlertTriangle className="w-3 h-3" /> OVERDUE</span> : 
                        <span className="flex items-center gap-1 text-green-400 text-xs bg-green-500/10 px-2 py-1 rounded"><CheckCircle className="w-3 h-3" /> ACTIVE</span>
                      }
                    </td>
                    <td className="p-4">
                      {isOverdue && (
                        <button onClick={() => handleMarkPaid(m.id)} className="bg-green-600 hover:bg-green-500 text-white px-3 py-1 rounded text-xs font-bold shadow-[0_0_10px_rgba(34,197,94,0.4)]">MARK PAID</button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- AUTH & DASHBOARD SCREENS ---

const AuthScreen = ({ mode, onAuth, onBack, onSwitchMode, preSelectedPlan }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(preSelectedPlan || '1M'); // Use pre-selected or default
  const isLogin = mode === 'login';

  const handleSubmit = async (e: any) => {
    e.preventDefault(); setLoading(true);
    
    // ADMIN LOGIN BYPASS
    if (isLogin && email === 'admin@cyberfit.com' && password === 'admin123') {
      onAuth({ role: 'admin', full_name: 'Administrator' });
      return;
    }

    if (isLogin) {
      try { const { data, error } = await supabase.from('members').select('*').eq('email', email).eq('passkey', password).single(); if (error || !data) alert("Invalid Login!"); else onAuth(data); } catch (err) { alert("Connection Error."); }
    } else {
      try { 
        const today = new Date();
        const plan = SUBSCRIPTION_PLANS.find(p => p.id === selectedPlan);
        const monthsToAdd = plan ? plan.duration : 1;
        const nextDue = new Date(new Date().setMonth(today.getMonth() + monthsToAdd)).toDateString();
        
        const { error } = await supabase.from('members').insert({ 
          full_name: name, 
          email: email, 
          passkey: password, 
          join_date: today.toDateString(), 
          next_due: nextDue, 
          status: 'Active',
          streak: 0,
          last_checkin: '',
          plan_name: plan?.name,
          plan_price: plan?.price,
          goal: 'BULK' 
        }); 
        if (error) alert("Error: " + error.message); else { alert("Account Created! Please Log In."); onSwitchMode('login'); } 
      } catch (err) { alert("Something went wrong."); }
    } setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20 relative"><div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[120px] -z-10 ${isLogin ? 'bg-cyan-900/20' : 'bg-purple-900/20'}`}></div>
      <div className="w-full max-w-2xl bg-gray-900/80 border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden">
        <button onClick={onBack} className="absolute top-4 left-4 p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all"><ArrowLeft className="w-5 h-5" /></button>
        <div className="text-center mb-8 mt-2"><h2 className="text-3xl font-bold text-white mb-2">{isLogin ? 'WELCOME BACK' : 'INITIATE PROTOCOL'}</h2><p className="text-gray-400 text-sm">{isLogin ? 'Enter your credentials.' : 'Select your tier and create identity.'}</p></div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div className="grid md:grid-cols-4 gap-2 mb-6">
              {SUBSCRIPTION_PLANS.map((plan) => (
                <div key={plan.id} onClick={() => setSelectedPlan(plan.id)} className={`cursor-pointer p-2 rounded-xl border text-center transition-all ${selectedPlan === plan.id ? `bg-white/10 ${plan.color} ring-1 ring-current` : 'bg-black/40 border-white/10 text-gray-500 hover:bg-white/5'}`}>
                  <h4 className="font-bold text-xs mb-1">{plan.name.split(' (')[0]}</h4>
                  <p className="text-sm font-bold text-white">{plan.price}</p>
                </div>
              ))}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            {!isLogin && (<div><label className="block text-xs font-mono text-purple-400 mb-2">FULL NAME</label><input type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-purple-500 focus:outline-none transition-all" required /></div>)}
            <div className={isLogin ? 'col-span-2' : ''}><label className={`block text-xs font-mono mb-2 ${isLogin ? 'text-cyan-400' : 'text-purple-400'}`}>EMAIL</label><input type="email" placeholder="user@cyberfit.com" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:outline-none transition-all" required /></div>
            <div className="col-span-2"><label className={`block text-xs font-mono mb-2 ${isLogin ? 'text-cyan-400' : 'text-purple-400'}`}>PASSWORD</label><input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:outline-none transition-all" required /></div>
          </div>

          <button type="submit" disabled={loading} className={`w-full font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 text-white ${isLogin ? 'bg-cyan-600 hover:bg-cyan-500' : 'bg-purple-600 hover:bg-purple-500'}`}>{loading ? <Loader2 className="animate-spin" /> : (isLogin ? 'LOGIN' : 'CONFIRM & JOIN')}</button>
        </form>
        <div className="mt-6 text-center text-sm text-gray-500">{isLogin ? (<p>No account? <button onClick={() => onSwitchMode('signup')} className="text-cyan-400 hover:underline font-bold ml-1">Sign up</button></p>) : (<p>Has account? <button onClick={() => onSwitchMode('login')} className="text-purple-400 hover:underline font-bold ml-1">Log in</button></p>)}</div>
      </div>
    </div>
  );
};

const DashboardView = ({ user, onLogout, onBack }: any) => {
  const [currentUser, setCurrentUser] = useState(user);
  const [showSettings, setShowSettings] = useState(false);
  const [loadingCheckin, setLoadingCheckin] = useState(false);

  const handleCheckIn = async () => {
    const today = new Date().toDateString();
    if (currentUser.last_checkin === today) return; // Already checked in

    setLoadingCheckin(true);
    try {
      const newStreak = (currentUser.streak || 0) + 1;
      const { error } = await supabase.from('members').update({ streak: newStreak, last_checkin: today }).eq('id', currentUser.id);
      
      if (error) throw error;
      setCurrentUser({ ...currentUser, streak: newStreak, last_checkin: today });
    } catch (err) { alert("Check-in failed"); }
    setLoadingCheckin(false);
  };

  const handleGoalChange = (updatedUser: any) => {
    setCurrentUser(updatedUser);
    setShowSettings(false);
  };

  if (showSettings) {
    return <SettingsView user={currentUser} onBack={() => setShowSettings(false)} onSave={handleGoalChange} />;
  }

  const isCheckedIn = currentUser.last_checkin === new Date().toDateString();

  return (
    <div className="min-h-screen pt-28 px-4 pb-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">
            HELLO, <span className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]">{currentUser.full_name?.toUpperCase()}</span>
          </h1>
          <p className="text-gray-400">Plan: <span className="text-white font-bold">{currentUser.plan_name || 'STANDARD'}</span></p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowSettings(true)} className="flex items-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-lg transition-all text-sm font-bold"><Settings className="w-4 h-4" /> SETTINGS</button>
          <button onClick={onLogout} className="flex items-center gap-2 border border-red-500/30 text-red-400 hover:bg-red-500/10 px-4 py-2 rounded-lg transition-all text-sm font-bold"><LogOut className="w-4 h-4" /> DISCONNECT</button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {/* STREAK CARD */}
        <div className="bg-gray-900/50 border border-white/10 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300">
          <div className="absolute top-0 right-0 p-4 opacity-10"><Trophy className="w-16 h-16 text-purple-400" /></div>
          <div><p className="text-xs font-mono text-purple-400 mb-1">TRAINING STREAK</p><h3 className="text-4xl font-bold text-white mb-2">{currentUser.streak || 0} <span className="text-lg text-gray-500">DAYS</span></h3></div>
          <button 
            onClick={handleCheckIn} 
            disabled={isCheckedIn || loadingCheckin}
            className={`mt-4 w-full py-2 rounded font-bold text-sm transition-all ${isCheckedIn ? 'bg-green-500/20 text-green-400 cursor-default' : 'bg-purple-600 hover:bg-purple-500 text-white'}`}
          >
            {loadingCheckin ? 'SYNCING...' : (isCheckedIn ? 'CHECKED IN TODAY' : 'CHECK IN NOW')}
          </button>
        </div>

        {/* PAYMENT CARD */}
        <div className="bg-gray-900/50 border border-red-500/30 rounded-2xl p-6 relative overflow-hidden hover:border-red-500/50 hover:shadow-[0_0_20px_rgba(248,113,113,0.2)] transition-all duration-300">
           <div className="absolute top-0 right-0 p-4 opacity-10"><CreditCard className="w-16 h-16 text-red-400" /></div>
          <p className="text-xs font-mono text-red-400 mb-1">NEXT PAYMENT DUE</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-bold text-white">{currentUser.plan_price || '₹ 2,000'}</h3>
          </div>
          <p className="text-white mt-2 text-sm">Due on: <span className="font-bold">{currentUser.next_due}</span></p>
          <button className="mt-4 w-full bg-white text-black font-bold py-2 rounded hover:bg-gray-200 transition-colors text-sm">PAY NOW</button>
        </div>

        {/* ENROLLMENT CARD */}
        <div className="bg-gray-900/50 border border-white/10 rounded-2xl p-6 relative overflow-hidden hover:border-green-500/50 hover:shadow-[0_0_20px_rgba(74,222,128,0.2)] transition-all duration-300">
          <div className="absolute top-0 right-0 p-4 opacity-10"><Calendar className="w-16 h-16 text-cyan-400" /></div>
          <p className="text-xs font-mono text-cyan-400 mb-1">ENROLLMENT DATE</p>
          <h3 className="text-2xl font-bold text-white mb-2">{currentUser.join_date}</h3>
          <span className="inline-flex items-center gap-1 text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded-full"><ShieldCheck className="w-3 h-3" /> Status: {currentUser.status}</span>
        </div>
      </div>

      {/* TRAINING */}
      <div className="bg-black/40 border border-white/10 rounded-2xl p-8 mb-12 hover:border-cyan-500/30 transition-all duration-300"><div className="flex items-center gap-3 mb-8"><Activity className="w-6 h-6 text-cyan-400" /><h3 className="text-xl font-bold text-white">NEURAL TRAINING DATABASE</h3></div><TrainingModule /></div>
      
      {/* DIET */}
      <div className="bg-black/40 border border-white/10 rounded-2xl p-8 mb-12 hover:border-orange-500/30 transition-all duration-300">
        <div className="flex items-center gap-3 mb-8"><Utensils className="w-6 h-6 text-orange-400" /><h3 className="text-xl font-bold text-white">NUTRITION MATRIX</h3></div>
        <WeeklyDietView user={currentUser} onBack={() => setShowSettings(false)} onChangeGoal={() => setShowSettings(true)} />
      </div>
    </div>
  );
};

// --- SHARED ---
const Navbar = ({ onNavigate, isLoggedIn, onLogout }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="flex items-center justify-between h-20"><div className="flex-shrink-0 cursor-pointer" onClick={() => onNavigate('home')}><span className="text-2xl font-bold tracking-wider text-white">CYBER<span className="text-cyan-400">FIT</span></span></div><div className="hidden md:block"><div className="ml-10 flex items-baseline space-x-8">
      {['Home', 'Products', 'Pricing', 'Contact'].map((item) => (
        <button key={item} onClick={() => onNavigate(item.toLowerCase())} className="text-gray-300 hover:text-cyan-400 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">{item}</button>
      ))}
    </div></div><div className="hidden md:flex items-center space-x-4">{isLoggedIn ? (<button onClick={() => onNavigate('dashboard')} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-cyan-400 px-4 py-2 rounded-full text-sm font-bold transition-all border border-cyan-500/20"><LayoutDashboard className="w-4 h-4" /> DASHBOARD</button>) : (<><button onClick={() => onNavigate('login')} className="text-white border border-gray-600 hover:border-cyan-400 px-4 py-2 rounded-full text-sm font-medium transition-all">Log in</button><button onClick={() => onNavigate('signup')} className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white px-6 py-2 rounded-full text-sm font-medium transition-all shadow-[0_0_15px_rgba(6,182,212,0.5)]">Sign up</button></>)}</div><div className="md:hidden"><button onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white">{isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button></div></div></div></nav>
  );
};

const Features = ({ onNavigate, isLoggedIn, onOpenChat }: any) => {
  const features = [
    { title: "TRAINING PROTOCOLS", icon: User, color: "text-cyan-400", action: () => isLoggedIn ? onNavigate('dashboard') : onNavigate('login'), btn: "ACCESS DATABASE" },
    { title: "AI HYBRID COACH", icon: Monitor, color: "text-purple-400", action: onOpenChat, btn: "INITIALIZE" },
    { title: "CYBER STORE", icon: Dumbbell, color: "text-pink-400", action: () => onNavigate('products'), btn: "OPEN ARMORY" },
    { title: "BALANCED NUTRITION", icon: Folder, color: "text-blue-400", action: () => isLoggedIn ? onNavigate('dashboard') : onNavigate('login'), btn: "VIEW SPECS" }
  ];

  const glowMap: any = {
    "text-cyan-400": "hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] hover:border-cyan-400/50",
    "text-purple-400": "hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] hover:border-purple-400/50",
    "text-pink-400": "hover:shadow-[0_0_20px_rgba(244,114,182,0.5)] hover:border-pink-400/50",
    "text-blue-400": "hover:shadow-[0_0_20px_rgba(96,165,250,0.5)] hover:border-blue-400/50"
  };

  return (
    <section className="py-20 max-w-7xl mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-6">
        {features.map((f, i) => {
          const borderColor = `hover:border-${f.color.replace("text-", "")}`;
          return (
            <div key={i} className="bg-gray-900/50 border border-white/10 p-6 rounded-2xl flex items-center gap-4 hover:border-white/20 transition-all group/card">
              <f.icon className={`w-8 h-8 ${f.color}`} />
              <div className="flex-1">
                <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
                <button
                  onClick={f.action}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-lg
                    bg-white/5 border border-white/10
                    text-xs font-bold text-gray-300
                    transition-all duration-300
                    hover:text-white hover:scale-105 hover:-translate-y-0.5
                    ${glowMap[f.color]}
                    group/btn
                  `}
                >
                  {f.btn}
                  <ChevronRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const Hero = ({ onGetStarted }: any) => {
  const [init, setInit] = useState(false);
  useEffect(() => { initParticlesEngine(async (engine) => { await loadSlim(engine); }).then(() => { setInit(true); }); }, []);
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0">{init && (<Particles id="tsparticles" options={{ background: { color: { value: "transparent" } }, fpsLimit: 120, interactivity: { events: { onHover: { enable: true, mode: "grab" }, onClick: { enable: true, mode: "push" }, }, modes: { grab: { distance: 200, links: { opacity: 1 } }, push: { quantity: 4 }, }, }, particles: { color: { value: ["#22d3ee", "#a855f7"] }, links: { color: "#ffffff", distance: 150, enable: true, opacity: 0.2, width: 1, }, move: { direction: "none", enable: true, outModes: { default: "bounce" }, random: false, speed: 1, straight: false, }, number: { density: { enable: true }, value: 100 }, opacity: { value: 0.5 }, shape: { type: "circle" }, size: { value: { min: 1, max: 3 } }, }, detectRetina: true, }} className="w-full h-full" />)}</div>
      <div className="relative z-10 text-center px-4 pointer-events-none">
        <h1 className="text-6xl md:text-8xl font-extrabold text-white mb-6 tracking-tight"><span className="drop-shadow-[0_0_30px_rgba(34,211,238,0.6)]">CYBER</span><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 drop-shadow-[0_0_30px_rgba(168,85,247,0.6)]">FIT</span></h1>
        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-8 backdrop-blur-sm bg-black/30 p-4 rounded-xl border border-white/10">Upgrade your biological hardware with next-gen training protocols.</p>
        <div className="pointer-events-auto"><button onClick={onGetStarted} className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-10 py-4 rounded-full shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all hover:scale-105">START TRAINING</button></div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-0"></div>
    </section>
  );
};

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'login' | 'signup' | 'dashboard' | 'products' | 'contact' | 'pricing' | 'admin'>('home');
  const [user, setUser] = useState<any>(null);
  const [preSelectedPlan, setPreSelectedPlan] = useState<string | null>(null);

  const handleLoginSuccess = (userData: any) => { 
    setUser(userData);
    if (userData.role === 'admin') {
      setCurrentView('admin'); // Redirect to Admin Dashboard
    } else {
      setCurrentView('dashboard');
    }
  };
  
  const handleLogout = () => { setUser(null); setCurrentView('home'); };
  const handleSelectPlan = (planId: string) => { setPreSelectedPlan(planId); setCurrentView('signup'); };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-cyan-500 selection:text-black"><div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none"><div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px]"></div><div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-900/20 rounded-full blur-[120px]"></div></div>
      {!user?.role?.includes('admin') && <Navbar onNavigate={setCurrentView} isLoggedIn={!!user} onLogout={handleLogout} />}
      <main>
        {currentView === 'home' && (<><Hero onGetStarted={() => setCurrentView('signup')} /><Features onNavigate={setCurrentView} isLoggedIn={!!user} onOpenChat={() => document.getElementById('chat-btn')?.click()} /></>)}
        {(currentView === 'login' || currentView === 'signup') && (<AuthScreen mode={currentView} onAuth={handleLoginSuccess} onBack={() => setCurrentView('home')} onSwitchMode={(mode: any) => setCurrentView(mode)} preSelectedPlan={preSelectedPlan} />)}
        {currentView === 'dashboard' && user && user.role !== 'admin' && (<DashboardView user={user} onLogout={handleLogout} onBack={() => setCurrentView('home')} />)}
        {currentView === 'admin' && user && user.role === 'admin' && (<AdminDashboard onLogout={handleLogout} onBack={() => setCurrentView('home')} />)}
        {currentView === 'products' && <ProductsView onBack={() => setCurrentView('home')} />}
        {currentView === 'contact' && <ContactView onBack={() => setCurrentView('home')} />}
        {currentView === 'pricing' && <PricingView onBack={() => setCurrentView('home')} onSelectPlan={handleSelectPlan} />}
      </main>
      <div id="chat-wrapper"><ChatWidget onNavigate={setCurrentView} /></div><button id="chat-btn" className="hidden" onClick={() => document.querySelector('#chat-wrapper button')?.click()}></button>
      {currentView === 'home' && <footer className="border-t border-white/10 bg-black py-8 text-center text-gray-600 text-sm">&copy; 2025 CYBERFIT Technologies.</footer>}
    </div>
  );
}
