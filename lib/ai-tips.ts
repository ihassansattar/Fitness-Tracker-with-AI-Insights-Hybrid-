import { Workout, AITip, WorkoutType } from './types';
import { calculateCurrentStreak, getWorkoutCategory } from './workout-utils';

const tipDatabase = {
  run: {
    low: [
      'Nice easy run! Light jogs are perfect for active recovery.',
      'Great pace for building endurance. Consider this as your base training.',
      'Easy runs help improve your aerobic capacity. Keep it comfortable!',
      'Perfect recovery pace! Your body is building endurance efficiently.',
    ],
    medium: [
      'Great run! Remember to hydrate well and consider some light stretching.',
      'Solid moderate effort! This pace builds both speed and endurance.',
      'Perfect training zone! Try to maintain this effort for longer sessions.',
      'Good tempo work! This intensity improves your lactate threshold.',
    ],
    high: [
      'Intense run! Make sure to cool down properly and get adequate rest.',
      'High-intensity work pays off! Consider a recovery day tomorrow.',
      'Excellent effort! Your body needs 24-48 hours to recover from this intensity.',
      'Great speed work! High intensity improves VO2 max and running economy.',
    ],
  },
  cycling: {
    low: [
      'Nice easy ride! Perfect for active recovery or exploring new routes.',
      'Low-intensity cycling is great for joint health and circulation.',
      'Easy spinning helps flush out metabolic waste from harder sessions.',
      'Great for building aerobic base! Keep that cadence smooth.',
    ],
    medium: [
      'Great ride! Cycling is excellent for cardiovascular fitness.',
      'Moderate cycling builds leg strength and aerobic capacity.',
      'Keep pedaling! Consistency in training leads to lasting improvements.',
      'Perfect endurance pace! Your legs are getting stronger.',
    ],
    high: [
      'Intense cycling session! High-intensity intervals boost performance rapidly.',
      'Hard riding demands proper fuel and recovery. Don\'t skip meals!',
      'Excellent effort! Your cardiovascular system is getting stronger.',
      'Great power output! Make sure to refuel with carbs and protein.',
    ],
  },
  swimming: {
    low: [
      'Gentle swimming is excellent for full-body recovery.',
      'Water workouts are easy on joints while building endurance.',
      'Perfect for active recovery between intense training days.',
      'Swimming helps improve breathing technique and core stability.',
    ],
    medium: [
      'Great swimming session! Full-body workout with minimal joint stress.',
      'Swimming builds incredible cardiovascular endurance and muscle tone.',
      'Excellent technique work! Focus on smooth, efficient strokes.',
      'Perfect cross-training activity that works every muscle group.',
    ],
    high: [
      'Intense swimming workout! Your entire body is getting stronger.',
      'High-intensity swimming builds exceptional cardiovascular fitness.',
      'Great anaerobic work! Swimming sprints boost power and speed.',
      'Excellent full-body conditioning! Remember proper stroke technique.',
    ],
  },
  weightlifting: {
    low: [
      'Good form practice session! Focus on technique over weight.',
      'Light lifting day helps with muscle activation and recovery.',
      'Perfect for working on mind-muscle connection.',
      'Technique work builds the foundation for heavier lifts.',
    ],
    medium: [
      'Solid strength session! Make sure to get adequate protein for muscle repair.',
      'Great lifting! Your muscles will thank you for the progressive overload.',
      'Keep up the consistent work - strength gains come from regular training.',
      'Perfect training load! Your muscles are adapting and growing stronger.',
    ],
    high: [
      'Intense lifting session! Prioritize rest and nutrition for optimal recovery.',
      'Heavy lifting demands heavy recovery. Get 7-9 hours of sleep tonight.',
      'Excellent strength work! Consider a deload week if you\'ve been training hard.',
      'Great power development! Heavy weights build maximal strength.',
    ],
  },
  yoga: {
    low: [
      'Gentle yoga session! Perfect for stress relief and flexibility.',
      'Restorative practice helps balance intense training days.',
      'Mindful movement is just as important as intense exercise.',
      'Great for mental clarity and physical recovery.',
    ],
    medium: [
      'Great yoga flow! The combination of strength and flexibility is powerful.',
      'Vinyasa practice improves both physical and mental well-being.',
      'Balance and core strength gained from yoga benefits all activities.',
      'Perfect mind-body connection! Yoga enhances overall fitness.',
    ],
    high: [
      'Challenging yoga session! Advanced poses require patience and consistency.',
      'Power yoga is a full-body workout. Honor your body\'s limits.',
      'Strong practice! The mental focus developed here transfers to all areas of life.',
      'Intense flow work! You\'re building incredible functional strength.',
    ],
  },
  pushups: {
    low: [
      'Good bodyweight work! Pushups are a perfect anywhere exercise.',
      'Building foundation strength with bodyweight movements is smart.',
      'Form over quantity - perfect pushups build real strength.',
      'Great upper body activation! Focus on controlled movement.',
    ],
    medium: [
      'Solid pushup session! Upper body strength is looking good.',
      'Consistent bodyweight training builds functional strength.',
      'Great job! Try variations like diamond or wide-grip pushups next time.',
      'Perfect pushing power! Your chest, shoulders, and triceps are developing.',
    ],
    high: [
      'Intense pushup workout! Your chest, shoulders, and triceps are firing.',
      'High-rep bodyweight training builds muscular endurance.',
      'Excellent effort! Consider adding explosive or plyometric variations.',
      'Great muscular endurance! High-volume pushups build incredible stamina.',
    ],
  },
  hiking: {
    low: [
      'Beautiful nature walk! Hiking connects you with the outdoors.',
      'Gentle hiking is perfect for mental health and light cardio.',
      'Fresh air and movement - the perfect combination for wellness.',
      'Nature therapy combined with exercise! Great for stress relief.',
    ],
    medium: [
      'Great hike! Trails provide excellent functional fitness training.',
      'Hiking builds leg strength while enjoying beautiful scenery.',
      'Perfect outdoor cardio! Uneven terrain challenges stabilizing muscles.',
      'Excellent adventure fitness! Hiking improves balance and endurance.',
    ],
    high: [
      'Challenging hike! Steep terrain builds incredible leg strength.',
      'Intense hiking session! Great for cardiovascular and muscular endurance.',
      'Mountain climbing demands full-body strength and mental toughness.',
      'Epic adventure! High-intensity hiking burns serious calories.',
    ],
  },
  dancing: {
    low: [
      'Fun dance session! Movement with music boosts mood and fitness.',
      'Dancing is the perfect combination of cardio and coordination.',
      'Great way to stay active while having fun!',
      'Rhythm and movement - dancing improves coordination and balance.',
    ],
    medium: [
      'Great dance workout! Cardio that doesn\'t feel like exercise.',
      'Dancing builds cardiovascular fitness while improving coordination.',
      'Perfect full-body workout with a smile! Keep moving to the beat.',
      'Excellent agility training! Dancing enhances neuromuscular coordination.',
    ],
    high: [
      'Intense dance session! High-energy movement burns major calories.',
      'Dancing at this intensity is serious cardio! Great fat-burning workout.',
      'Excellent plyometric training! Quick movements build explosive power.',
      'Amazing workout! Dance combines cardio, strength, and coordination.',
    ],
  },
  basketball: {
    low: [
      'Fun basketball session! Sport-specific movement patterns.',
      'Casual shooting builds hand-eye coordination and basic conditioning.',
      'Basketball skills practice with light cardio benefits.',
      'Great way to work on fundamentals while staying active.',
    ],
    medium: [
      'Great basketball game! Excellent for agility and cardiovascular fitness.',
      'Court time builds explosive power and quick decision-making skills.',
      'Perfect interval training! Basketball naturally varies intensity.',
      'Excellent sport conditioning! Builds functional athletic movement.',
    ],
    high: [
      'Intense basketball session! Great for anaerobic power and agility.',
      'High-intensity court time builds incredible athletic conditioning.',
      'Excellent plyometric training! All that jumping builds explosive power.',
      'Amazing workout! Basketball combines cardio, strength, and mental toughness.',
    ],
  },
  soccer: {
    low: [
      'Light soccer practice! Great for footwork and basic conditioning.',
      'Casual play builds coordination and cardiovascular base.',
      'Perfect for skill development and light cardio.',
      'Fun way to improve agility and ball handling skills.',
    ],
    medium: [
      'Great soccer session! Excellent full-body conditioning workout.',
      'Field time builds cardiovascular endurance and leg strength.',
      'Perfect interval training! Soccer naturally varies pace and intensity.',
      'Excellent agility training! Quick direction changes build athletic power.',
    ],
    high: [
      'Intense soccer match! Outstanding cardiovascular and muscular conditioning.',
      'High-intensity play builds incredible endurance and explosive power.',
      'Amazing workout! Soccer combines cardio, strength, and mental strategy.',
      'Elite-level conditioning! Soccer demands full-body athletic performance.',
    ],
  },
  tennis: {
    low: [
      'Light tennis practice! Great for hand-eye coordination.',
      'Casual play improves reaction time and basic conditioning.',
      'Perfect for working on technique while staying active.',
      'Tennis builds coordination and strategic thinking skills.',
    ],
    medium: [
      'Great tennis match! Excellent for agility and cardiovascular fitness.',
      'Court time builds explosive movements and quick reflexes.',
      'Perfect interval training with short bursts of high intensity.',
      'Excellent sport conditioning! Tennis works the entire body.',
    ],
    high: [
      'Intense tennis session! Outstanding agility and power development.',
      'High-level play builds incredible reaction time and endurance.',
      'Amazing full-body workout! Tennis combines power, speed, and strategy.',
      'Elite conditioning! Competitive tennis demands peak athletic performance.',
    ],
  },
  rowing: {
    low: [
      'Smooth rowing session! Perfect full-body, low-impact exercise.',
      'Gentle rowing builds endurance while being easy on joints.',
      'Great technique practice! Focus on smooth, controlled strokes.',
      'Perfect cardio that works 85% of your body\'s muscles.',
    ],
    medium: [
      'Great rowing workout! Excellent for cardiovascular and strength training.',
      'Rowing builds incredible posterior chain strength and endurance.',
      'Perfect full-body conditioning! Every stroke works multiple muscle groups.',
      'Excellent power endurance training! Rowing builds functional strength.',
    ],
    high: [
      'Intense rowing session! Outstanding full-body power development.',
      'High-intensity rowing builds incredible cardiovascular fitness.',
      'Amazing anaerobic training! Rowing sprints boost power and endurance.',
      'Elite conditioning! Rowing demands full-body strength and stamina.',
    ],
  },
  pilates: {
    low: [
      'Gentle Pilates session! Perfect for core stability and flexibility.',
      'Mindful movement builds body awareness and postural strength.',
      'Great for rehabilitation and injury prevention.',
      'Perfect foundation work! Pilates builds deep core stability.',
    ],
    medium: [
      'Great Pilates workout! Excellent for core strength and body alignment.',
      'Pilates builds functional strength and improves movement quality.',
      'Perfect complement to other training! Enhances stability and control.',
      'Excellent mind-body connection! Pilates improves movement efficiency.',
    ],
    high: [
      'Challenging Pilates session! Advanced movements build incredible core power.',
      'Intense Pilates demands exceptional body control and strength.',
      'Amazing functional training! Advanced Pilates builds total-body strength.',
      'Elite movement quality! High-level Pilates enhances all athletic performance.',
    ],
  },
  boxing: {
    low: [
      'Light boxing practice! Great for coordination and basic conditioning.',
      'Shadow boxing builds technique while providing cardio benefits.',
      'Perfect for stress relief and hand-eye coordination.',
      'Great way to learn fundamentals while staying active.',
    ],
    medium: [
      'Great boxing workout! Excellent for cardiovascular fitness and power.',
      'Boxing builds incredible hand speed and full-body coordination.',
      'Perfect interval training! Boxing naturally varies intensity.',
      'Excellent stress relief! Boxing is great for mental and physical health.',
    ],
    high: [
      'Intense boxing session! Outstanding conditioning and power development.',
      'High-intensity boxing builds incredible anaerobic fitness.',
      'Amazing full-body workout! Boxing combines cardio, strength, and mental focus.',
      'Elite training! Boxing develops exceptional hand speed and power.',
    ],
  },
  crossfit: {
    low: [
      'Scaled CrossFit session! Focus on movement quality over intensity.',
      'Perfect for learning functional movement patterns.',
      'Great foundation work! Proper form builds long-term success.',
      'Excellent introduction to varied functional fitness.',
    ],
    medium: [
      'Great CrossFit WOD! Excellent functional fitness conditioning.',
      'CrossFit builds incredible work capacity across broad time domains.',
      'Perfect varied training! Constantly varied movements prevent plateaus.',
      'Excellent functional strength! CrossFit builds real-world fitness.',
    ],
    high: [
      'Intense CrossFit session! Outstanding conditioning and mental toughness.',
      'High-intensity CrossFit builds exceptional work capacity.',
      'Amazing metabolic conditioning! CrossFit pushes all energy systems.',
      'Elite training! CrossFit develops incredible functional fitness.',
    ],
  },
};

// Function to generate personalized tips based on workout history
function generatePersonalizedTip(workout: Workout, workoutHistory: Workout[] = []): string {
  const baseIntensityTips = tipDatabase[workout.type]?.[workout.intensity] || [];

  if (workoutHistory.length === 0) {
    return baseIntensityTips[Math.floor(Math.random() * baseIntensityTips.length)];
  }

  // Analyze workout patterns for personalized advice
  const currentStreak = calculateCurrentStreak(workoutHistory);
  const recentWorkouts = workoutHistory.slice(0, 7); // Last 7 workouts
  const sameTypeRecentCount = recentWorkouts.filter(w => w.type === workout.type).length;
  const highIntensityCount = recentWorkouts.filter(w => w.intensity === 'high').length;
  const totalDurationThisWeek = recentWorkouts.reduce((sum, w) => sum + w.duration, 0);

  // Generate contextual tips based on patterns
  const contextualTips: string[] = [];

  // Streak-based tips
  if (currentStreak >= 7) {
    contextualTips.push("Amazing 7+ day streak! Consider a rest day to let your body recover and adapt.");
  } else if (currentStreak >= 3) {
    contextualTips.push(`Great ${currentStreak}-day streak! Consistency is the key to long-term fitness success.`);
  } else if (currentStreak === 1) {
    contextualTips.push("Welcome back! Getting started again is always the hardest part.");
  }

  // Variety-based tips
  if (sameTypeRecentCount >= 4) {
    contextualTips.push(`You've done ${workout.type} 4+ times recently. Consider mixing in some cross-training!`);
  }

  // Intensity-based tips
  if (highIntensityCount >= 4 && workout.intensity === 'high') {
    contextualTips.push("That's a lot of high-intensity work lately. Your body might benefit from an easier session tomorrow.");
  }

  // Duration-based tips
  if (totalDurationThisWeek > 300) { // 5+ hours
    contextualTips.push("You've put in serious work this week! Make sure you're getting adequate recovery and nutrition.");
  } else if (totalDurationThisWeek < 60) { // Less than 1 hour
    contextualTips.push("Great start this week! Try to add a few more sessions to build momentum.");
  }

  // Workout-specific details tips
  if (workout.details?.heartRateMax && workout.details.heartRateMax > 180) {
    contextualTips.push("High max heart rate! Make sure you cool down properly and monitor how you feel.");
  }

  if (workout.details?.perceivedExertion && workout.details.perceivedExertion >= 8) {
    contextualTips.push("That felt really hard! High perceived exertion means you pushed your limits today.");
  }

  // Use contextual tip if available, otherwise fall back to base tips
  if (contextualTips.length > 0) {
    return contextualTips[Math.floor(Math.random() * contextualTips.length)];
  }

  return baseIntensityTips[Math.floor(Math.random() * baseIntensityTips.length)];
}

export function generateAITip(workout: Workout, workoutHistory?: Workout[]): AITip {
  const tip = generatePersonalizedTip(workout, workoutHistory);

  // Determine category based on tip content and workout characteristics
  let category: AITip['category'] = 'motivation';

  if (tip.toLowerCase().includes('hydrat') || tip.toLowerCase().includes('water')) {
    category = 'hydration';
  } else if (tip.toLowerCase().includes('recover') || tip.toLowerCase().includes('rest') || tip.toLowerCase().includes('sleep')) {
    category = 'recovery';
  } else if (tip.toLowerCase().includes('form') || tip.toLowerCase().includes('technique')) {
    category = 'form';
  } else if (tip.toLowerCase().includes('protein') || tip.toLowerCase().includes('nutrition') || tip.toLowerCase().includes('fuel') || tip.toLowerCase().includes('eat')) {
    category = 'nutrition';
  } else if (tip.toLowerCase().includes('streak') || tip.toLowerCase().includes('consistency') || tip.toLowerCase().includes('progress')) {
    category = 'progress';
  } else if (tip.toLowerCase().includes('heart rate') || tip.toLowerCase().includes('intensity') || tip.toLowerCase().includes('monitor')) {
    category = 'safety';
  }

  return {
    id: Date.now().toString(),
    workoutId: workout.id,
    tip,
    category,
    createdAt: new Date(),
  };
}