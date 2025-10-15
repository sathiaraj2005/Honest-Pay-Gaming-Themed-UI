// import React, { useMemo, useState } from "react";
// import Navbar from "../components/Navbar";
// import Sidebar from "../components/Sidebar";
// import GameCard from "../components/Gamecard";

// import { motion } from "framer-motion";

// const typingVariants = {
//   hidden: { width: 0, opacity: 0 },
//   visible: {
//     width: "100%",
//     opacity: 1,
//     transition: {
//       duration: 2,       // typing duration
//       ease: "easeInOut"
//     }
//   }
// };

// export default function Dashboard() {
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [flippedId, setFlippedId] = useState(null);

//   const games = useMemo(() => [
//     {
//       id: "chess-1",
//       title: "Blitz Royale — Chess",
//       category: "Chess",
//       fee: 199,
//       players: "1v1",
//       image: "/assets/chess.jpg",
//       blurb: "Fast paced 5+0 blitz tournament. Ladder format, top 8 podium.",
//       rules: "5 minutes per player, no increment. Swiss 7 rounds. Fair play enforced.",
//       format: "Individual",
//       prize: "₹15,000"
//     },
//     {
//       id: "carrom-1",
//       title: "Precision Strike — Carrom",
//       category: "Carrom",
//       fee: 99,
//       players: "Singles / Doubles",
//       image: "/assets/carrom.jpg",
//       blurb: "Traditional carrom tournament. Knockout rounds, rapid matching.",
//       rules: "Board standards enforced. Official coin and striker. Time limits apply.",
//       format: "Team / Individual",
//       prize: "₹8,000"
//     },
//     {
//       id: "cricket-6",
//       title: "Street Cup — Cricket (T20)",
//       category: "Cricket",
//       fee: 499,
//       players: "5v5",
//       image: "/assets/cricket.jpg",
//       blurb: "5-a-side T20 style tournament. Skill-focused matches with leaderboards.",
//       rules: "20 overs per side, powerplay rules applied. Sub rules in playbook.",
//       format: "Team",
//       prize: "₹50,000"
//     },
//     {
//       id: "soccer-3",
//       title: "Mini Pitch — Soccer",
//       category: "Soccer",
//       fee: 349,
//       players: "7v7",
//       image: "/assets/soccer.jpg",
//       blurb: "Fast-paced small-field soccer tournament. Great for local teams.",
//       rules: "7 players, rolling subs, matches 20 minutes each.",
//       format: "Team",
//       prize: "₹30,000"
//     },
//     {
//       id: "valor-5",
//       title: "Valor Clash — FPS",
//       category: "FPS",
//       fee: 199,
//       players: "5v5",
//       image: "/assets/valor.jpg",
//       blurb: "Tactical shooter tournament. Team-based bracket.",
//       rules: "5v5 elimination rounds, fixed weapon sets for fair play.",
//       format: "Team",
//       prize: "₹40,000"
//     },
//     {
//       id: "cod-1",
//       title: "Pro League — Call of Duty",
//       category: "eSports",
//       fee: 149,
//       players: "5v5",
//       image: "/assets/callofduty.jpg",
//       blurb: "High-octane COD battles with tactical squads and intense action.",
//       rules: "Standard COD multiplayer rules. Best-of-3 maps.",
//       format: "Team",
//       prize: "₹15,000"
//     },
//     {
//       id: "pubg-7",
//       title: "Survivor Series",
//       category: "Battle Royale",
//       fee: 299,
//       players: "Squads",
//       image: "/assets/pubg.jpg",
//       blurb: "High stakes battle-royale style events, squad format.",
//       rules: "Standard BR rules, anti-cheat enforced.",
//       format: "Team",
//       prize: "₹60,000"
//     },
//     {
//       id: "tabletennis-4",
//       title: "Spin Masters — Table Tennis",
//       category: "Table Tennis",
//       fee: 129,
//       players: "Singles",
//       image: "/assets/tabletennis.png",
//       blurb: "Local ping-pong tournament with speedy match rotation.",
//       rules: "Best of 5, ITTF rules apply.",
//       format: "Individual",
//       prize: "₹7,000"
//     },
//     {
//       id: "badminton-8",
//       title: "SmashFest — Badminton",
//       category: "Badminton",
//       fee: 199,
//       players: "Singles / Doubles",
//       image: "/assets/badminton.jpg",
//       blurb: "Court-based tournament with professional refs.",
//       rules: "21 point rally scoring, match duration variable.",
//       format: "Individual/Team",
//       prize: "₹20,000"
//     },
//     {
//       id: "basketball-9",
//       title: "Hoops Hustle — Street Basketball",
//       category: "Basketball",
//       fee: 299,
//       players: "3v3",
//       image: "/assets/basketball.jpg",
//       blurb: "3x3 street-style matches. Intense half-court play.",
//       rules: "FIBA 3x3 rules. Quick rotation, timed matches.",
//       format: "Team",
//       prize: "₹25,000"
//     },
//     {
//       id: "kart-10",
//       title: "Drift Kings — Karting",
//       category: "Racing",
//       fee: 499,
//       players: "Solo",
//       image: "/assets/kart.jpg",
//       blurb: "High speed karting races at certified track.",
//       rules: "Safety gear mandatory. Qualifiers then finals.",
//       format: "Individual",
//       prize: "₹35,000"
//     },
//     {
//       id: "mma-11",
//       title: "Combat Arena — Mixed",
//       category: "Fighting",
//       fee: 399,
//       players: "Solo",
//       image: "/assets/mma.png",
//       blurb: "Competitive mixed combat styles tournament.",
//       rules: "Weight categories, licensed referees apply.",
//       format: "Individual",
//       prize: "₹45,000"
//     }
//   ], []);

//   // toggles flip; ensures parent flip state controls only one card open
//   const handleFlip = (id) => setFlippedId(prev => (prev === id ? null : id));
//   return (
//     <div className="min-h-screen bg-gray-50 overflow-x-hidden">
//       <Navbar onOpenSidebar={() => setSidebarOpen(true)} />
//       <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

//       <main className="max-w-7xl mx-auto px-4 py-8 overflow-x-hidden">
//         <div className="tournament-header">
//           <motion.h1
//             className="fighting-title"
//             variants={typingVariants}
//             initial="hidden"
//             animate="visible"
//           >
//             Tournaments
//           </motion.h1>
//           <motion.p
//             className="fighting-desc"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 2, duration: 1 }}
//           >
//             Book your spot and compete to win great prizes.
//           </motion.p>
//         </div>

//         {/* rest of your grid code */}
//       </main>
//     </div>
//   );
// }


















// import { motion } from "framer-motion";
// import Navbar from "../components/Navbar";
// import Sidebar from "../components/Sidebar";
// import GameCard from "../components/Gamecard";
// import { useMemo, useState } from "react";

// export default function Dashboard() {
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [flippedId, setFlippedId] = useState(null);

//   const games = useMemo(() => [
//     {
//       id: "chess-1",
//       title: "Blitz Royale — Chess",
//       category: "Chess",
//       fee: 199,
//       players: "1v1",
//       image: "/assets/chess.jpg",
//       blurb: "Fast paced 5+0 blitz tournament. Ladder format, top 8 podium.",
//       rules: "5 minutes per player, no increment. Swiss 7 rounds. Fair play enforced.",
//       format: "Individual",
//       prize: "₹15,000"
//     },
//     {
//       id: "carrom-1",
//       title: "Precision Strike — Carrom",
//       category: "Carrom",
//       fee: 99,
//       players: "Singles / Doubles",
//       image: "/assets/carrom.jpg",
//       blurb: "Traditional carrom tournament. Knockout rounds, rapid matching.",
//       rules: "Board standards enforced. Official coin and striker. Time limits apply.",
//       format: "Team / Individual",
//       prize: "₹8,000"
//     },
//     {
//       id: "cricket-6",
//       title: "Street Cup — Cricket (T20)",
//       category: "Cricket",
//       fee: 499,
//       players: "5v5",
//       image: "/assets/cricket.jpg",
//       blurb: "5-a-side T20 style tournament. Skill-focused matches with leaderboards.",
//       rules: "20 overs per side, powerplay rules applied. Sub rules in playbook.",
//       format: "Team",
//       prize: "₹50,000"
//     },
//     {
//       id: "soccer-3",
//       title: "Mini Pitch — Soccer",
//       category: "Soccer",
//       fee: 349,
//       players: "7v7",
//       image: "/assets/soccer.jpg",
//       blurb: "Fast-paced small-field soccer tournament. Great for local teams.",
//       rules: "7 players, rolling subs, matches 20 minutes each.",
//       format: "Team",
//       prize: "₹30,000"
//     },
//     {
//       id: "valor-5",
//       title: "Valor Clash — FPS",
//       category: "FPS",
//       fee: 199,
//       players: "5v5",
//       image: "/assets/valor.jpg",
//       blurb: "Tactical shooter tournament. Team-based bracket.",
//       rules: "5v5 elimination rounds, fixed weapon sets for fair play.",
//       format: "Team",
//       prize: "₹40,000"
//     },
//     {
//       id: "cod-1",
//       title: "Pro League — Call of Duty",
//       category: "eSports",
//       fee: 149,
//       players: "5v5",
//       image: "/assets/callofduty.jpg",
//       blurb: "High-octane COD battles with tactical squads and intense action.",
//       rules: "Standard COD multiplayer rules. Best-of-3 maps.",
//       format: "Team",
//       prize: "₹15,000"
//     },
//     {
//       id: "pubg-7",
//       title: "Survivor Series",
//       category: "Battle Royale",
//       fee: 299,
//       players: "Squads",
//       image: "/assets/pubg.jpg",
//       blurb: "High stakes battle-royale style events, squad format.",
//       rules: "Standard BR rules, anti-cheat enforced.",
//       format: "Team",
//       prize: "₹60,000"
//     },
//     {
//       id: "tabletennis-4",
//       title: "Spin Masters — Table Tennis",
//       category: "Table Tennis",
//       fee: 129,
//       players: "Singles",
//       image: "/assets/tabletennis.png",
//       blurb: "Local ping-pong tournament with speedy match rotation.",
//       rules: "Best of 5, ITTF rules apply.",
//       format: "Individual",
//       prize: "₹7,000"
//     },
//     {
//       id: "badminton-8",
//       title: "SmashFest — Badminton",
//       category: "Badminton",
//       fee: 199,
//       players: "Singles / Doubles",
//       image: "/assets/badminton.jpg",
//       blurb: "Court-based tournament with professional refs.",
//       rules: "21 point rally scoring, match duration variable.",
//       format: "Individual/Team",
//       prize: "₹20,000"
//     },
//     {
//       id: "basketball-9",
//       title: "Hoops Hustle — Street Basketball",
//       category: "Basketball",
//       fee: 299,
//       players: "3v3",
//       image: "/assets/basketball.jpg",
//       blurb: "3x3 street-style matches. Intense half-court play.",
//       rules: "FIBA 3x3 rules. Quick rotation, timed matches.",
//       format: "Team",
//       prize: "₹25,000"
//     },
//     {
//       id: "kart-10",
//       title: "Drift Kings — Karting",
//       category: "Racing",
//       fee: 499,
//       players: "Solo",
//       image: "/assets/kart.jpg",
//       blurb: "High speed karting races at certified track.",
//       rules: "Safety gear mandatory. Qualifiers then finals.",
//       format: "Individual",
//       prize: "₹35,000"
//     },
//     {
//       id: "mma-11",
//       title: "Combat Arena — Mixed",
//       category: "Fighting",
//       fee: 399,
//       players: "Solo",
//       image: "/assets/mma.png",
//       blurb: "Competitive mixed combat styles tournament.",
//       rules: "Weight categories, licensed referees apply.",
//       format: "Individual",
//       prize: "₹45,000"
//     }
//   ], []);

//   const handleFlip = (id) => setFlippedId(prev => (prev === id ? null : id));

//   const typingVariants = {
//     hidden: { width: 0, opacity: 0 },
//     visible: {
//       width: "100%",
//       opacity: 1,
//       transition: { duration: 2, ease: "easeInOut" }
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 overflow-x-hidden">
//       <Navbar onOpenSidebar={() => setSidebarOpen(true)} />
//       <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

//       <main className="max-w-7xl mx-auto px-4 py-8">
//         {/* HEADER */}
//         <div className="tournament-header">
//           <motion.h1
//             className="fighting-title"
//             variants={typingVariants}
//             initial="hidden"
//             animate="visible"
//           >
//             Tournaments
//           </motion.h1>
//           <motion.p
//             className="fighting-desc"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 2, duration: 1 }}
//           >
//             Book your spot and compete to win great prizes.
//           </motion.p>
//         </div>

//         {/* FILTER / SORT */}
//         <div className="flex justify-center gap-3 mb-6">
//           <button className="px-3 py-2 rounded-md bg-white border border-gray-200 hover:shadow transition">
//             Filter
//           </button>
//           <button className="px-3 py-2 rounded-md bg-white border border-gray-200 hover:shadow transition">
//             Sort
//           </button>
//         </div>

//         {/* GAME CARDS GRID */}
//         <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[360px]">
//           {games.map(game => (
//             <GameCard
//               key={game.id}
//               game={game}
//               isFlipped={flippedId === game.id}
//               onFlip={handleFlip}
//             />
//           ))}
//         </section>

//         {/* LOAD MORE */}
//         <div className="mt-10 flex justify-center">
//           <button className="px-6 py-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition">
//             Load more
//           </button>
//         </div>
//       </main>
//     </div>
//   );
// }












import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import GameCard from "../components/Gamecard";
import { useMemo, useState } from "react";
import confetti from "canvas-confetti";
import ConfettiEffect from "../components/confetti"; // 🎉

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [flippedId, setFlippedId] = useState(null);


  const games = useMemo(() => [
    {
      id: "chess-1",
      title: "Blitz Royale — Chess",
      category: "Chess",
      fee: 199,
      players: "1v1",
      image: "/assets/chess.jpg",
      blurb: "Fast paced 5+0 blitz tournament. Ladder format, top 8 podium.",
      rules: "5 minutes per player, no increment. Swiss 7 rounds. Fair play enforced.",
      format: "Individual",
      prize: "₹15,000"
    },
    {
      id: "carrom-1",
      title: "Precision Strike — Carrom",
      category: "Carrom",
      fee: 99,
      players: "Singles / Doubles",
      image: "/assets/carrom.jpg",
      blurb: "Traditional carrom tournament. Knockout rounds, rapid matching.",
      rules: "Board standards enforced. Official coin and striker. Time limits apply.",
      format: "Team / Individual",
      prize: "₹8,000"
    },
    {
      id: "cricket-6",
      title: "Street Cup — Cricket (T20)",
      category: "Cricket",
      fee: 499,
      players: "5v5",
      image: "/assets/cricket.jpg",
      blurb: "5-a-side T20 style tournament. Skill-focused matches with leaderboards.",
      rules: "20 overs per side, powerplay rules applied. Sub rules in playbook.",
      format: "Team",
      prize: "₹50,000"
    },
    {
      id: "soccer-3",
      title: "Mini Pitch — Soccer",
      category: "Soccer",
      fee: 349,
      players: "7v7",
      image: "/assets/soccer.jpg",
      blurb: "Fast-paced small-field soccer tournament. Great for local teams.",
      rules: "7 players, rolling subs, matches 20 minutes each.",
      format: "Team",
      prize: "₹30,000"
    },
    {
      id: "valor-5",
      title: "Valor Clash — FPS",
      category: "FPS",
      fee: 199,
      players: "5v5",
      image: "/assets/valor.jpg",
      blurb: "Tactical shooter tournament. Team-based bracket.",
      rules: "5v5 elimination rounds, fixed weapon sets for fair play.",
      format: "Team",
      prize: "₹40,000"
    },
    {
      id: "cod-1",
      title: "Pro League — Call of Duty",
      category: "eSports",
      fee: 149,
      players: "5v5",
      image: "/assets/callofduty.jpg",
      blurb: "High-octane COD battles with tactical squads and intense action.",
      rules: "Standard COD multiplayer rules. Best-of-3 maps.",
      format: "Team",
      prize: "₹15,000"
    },
    {
      id: "pubg-7",
      title: "Survivor Series",
      category: "Battle Royale",
      fee: 299,
      players: "Squads",
      image: "/assets/pubg.jpg",
      blurb: "High stakes battle-royale style events, squad format.",
      rules: "Standard BR rules, anti-cheat enforced.",
      format: "Team",
      prize: "₹60,000"
    },
    {
      id: "tabletennis-4",
      title: "Spin Masters — Table Tennis",
      category: "Table Tennis",
      fee: 129,
      players: "Singles",
      image: "/assets/tabletennis.png",
      blurb: "Local ping-pong tournament with speedy match rotation.",
      rules: "Best of 5, ITTF rules apply.",
      format: "Individual",
      prize: "₹7,000"
    },
    {
      id: "badminton-8",
      title: "SmashFest — Badminton",
      category: "Badminton",
      fee: 199,
      players: "Singles / Doubles",
      image: "/assets/badminton.jpg",
      blurb: "Court-based tournament with professional refs.",
      rules: "21 point rally scoring, match duration variable.",
      format: "Individual/Team",
      prize: "₹20,000"
    },
    {
      id: "basketball-9",
      title: "Hoops Hustle — Street Basketball",
      category: "Basketball",
      fee: 299,
      players: "3v3",
      image: "/assets/basketball.jpg",
      blurb: "3x3 street-style matches. Intense half-court play.",
      rules: "FIBA 3x3 rules. Quick rotation, timed matches.",
      format: "Team",
      prize: "₹25,000"
    },
    {
      id: "kart-10",
      title: "Drift Kings — Karting",
      category: "Racing",
      fee: 499,
      players: "Solo",
      image: "/assets/kart.jpg",
      blurb: "High speed karting races at certified track.",
      rules: "Safety gear mandatory. Qualifiers then finals.",
      format: "Individual",
      prize: "₹35,000"
    },
    {
      id: "mma-11",
      title: "Combat Arena — Mixed",
      category: "Fighting",
      fee: 399,
      players: "Solo",
      image: "/assets/mma.png",
      blurb: "Competitive mixed combat styles tournament.",
      rules: "Weight categories, licensed referees apply.",
      format: "Individual",
      prize: "₹45,000"
    }
  ], []);

  const handleFlip = (id) => setFlippedId(prev => (prev === id ? null : id));

  // Animations
const titleAnimation = {
  hidden: { opacity: 0, y: 120, scale: 3.8 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1.2,
      ease: [0.76, 0, 0.24, 1], // smooth cinematic curve
    },
  },
};

  const subtitleAnimation = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 1.5, delay: 2.1 } // after title animation
    }
  };

  const cardAnimation = {
    hidden: { opacity: 0, y: 40 },
    visible: i => ({
      opacity: 1,
      y: 0,
      transition: { delay: 2.5 + i * 0.15, duration: 0.4, ease: "easeInOut" }
    })
  };

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      <ConfettiEffect />
      <Navbar onOpenSidebar={() => setSidebarOpen(true)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* HEADER */}
        {/* HEADER */}
        <div className="tournament-header flex flex-col items-center justify-center text-center px-4 md:px-0 py-6 md:py-10">
          <motion.h1
            className="fighting-title text-5xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-wide leading-tight"
            variants={titleAnimation}
            initial="hidden"
            animate="visible"
          >
            Tournaments
          </motion.h1>

          <motion.p
            className="fighting-desc text-gray-300 text-base sm:text-lg md:text-xl mt-3 md:mt-4 max-w-[600px] font-nunito"
            variants={subtitleAnimation}
            initial="hidden"
            animate="visible"
          >
            Book your spot and compete to win great prizes.
          </motion.p>
        </div>


        {/* FILTER / SORT */}
        <div className="flex justify-center gap-3 mb-6">
          <button className="px-3 py-2 rounded-md bg-white border border-gray-200 hover:shadow transition">
            Filter
          </button>
          <button className="px-3 py-2 rounded-md bg-white border border-gray-200 hover:shadow transition">
            Sort
          </button>
        </div>

        {/* GAME CARDS GRID */}
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[360px]">
          {games.map((game, index) => (
            <motion.div
              key={game.id}
              custom={index}
              initial="hidden"
              animate="visible"
              variants={cardAnimation}
            >
              <GameCard
                game={game}
                isFlipped={flippedId === game.id}
                onFlip={handleFlip}
              />
            </motion.div>
          ))}
        </section>

        {/* LOAD MORE */}
        <div className="mt-10 flex justify-center">
          <button className="px-6 py-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition">
            Load more
          </button>
        </div>
      </main>
    </div>
  );
}
