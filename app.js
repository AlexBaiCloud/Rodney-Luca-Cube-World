"use strict";

const { Cube, Renderer, moves, inverse } = CubeEngine;
const $ = id => document.getElementById(id);
const lessons = {
  beginner: [
    {
      id: "b-meet", title: "Meet your cube", subtitle: "Make friends with the faces", time: "3 MIN · CUBE BASICS",
      intro: "Welcome, explorer! A 3×3 cube is a tiny puzzle planet. Before solving it, let’s learn what moves—and what stays put.",
      tip: "A center is your compass. Green pieces belong around the green center, even when the cube is mixed up.",
      steps: ["Find a center (1 color), an edge (2 colors), and a corner (3 colors). Centers stay in the same places relative to one another.",
        "For this first demo, white is on top, green in front, and red on the right. The virtual cube’s color scheme might differ from yours.",
        "Watch R: turn the right face clockwise as if you’re looking straight at that face. Try the mini-drill, then answer the question."],
      alg: "R", algNote: "One right-face turn. This is a notation warm-up, not a solve stage.",
      question: "Which piece tells you a face’s final color?", options: ["The center", "Any corner", "The brightest sticker"], answer: 0,
      feedback: "Exactly! Centers are your color compass.", badge: "Cube detective", top: "white"
    },
    {
      id: "b-cross", title: "Build the white cross", subtitle: "Four petals, one little flower", time: "5 MIN · FIRST LAYER",
      intro: "Mission: make a white plus sign with side colors that match their centers. A white face alone isn’t enough!",
      tip: "Try the daisy first: four white edge stickers around the yellow center. Ignore the corners for now.",
      steps: ["On your real cube, hold yellow on top. Move each white EDGE to the top layer, with its white sticker facing up, to make a daisy. Move U to keep finished petals out of your way.",
        "For each petal, turn U until its other sticker lines up with the same-colored side center. Turn that side face twice to send the petal to the white side.",
        "Repeat for all four petals. Turn the whole cube over to check: a white cross AND four side stickers matching their centers.",
        "Our isolated demo starts with white on top. A matched white-green edge is on the bottom; F2 brings it home. It is only one edge—not the whole daisy."],
      alg: "F2", algNote: "Front half-turn: an isolated cross-edge example.",
      question: "A good white cross needs…", options: ["Only four white stickers", "White edges AND matching side centers", "Four white corners"], answer: 1,
      feedback: "Yes! Check the side colors as well as the white plus sign.", badge: "Flower finder", top: "white"
    },
    {
      id: "b-corners", title: "Finish the white corners", subtitle: "Give every corner a home", time: "6 MIN · FIRST LAYER",
      intro: "Your cross has four cozy corner spaces. Each corner belongs between the centers of its three colors.",
      tip: "From here on, white stays on the BOTTOM and yellow on top. Regrip the whole cube once—not in the middle of a move sequence.",
      steps: ["Hold white down. Find a white corner in the top layer. Use U to put it above its home between the two matching side centers.",
        "Turn the whole cube around the vertical axis so that home is at the front-right-bottom. Keep white down.",
        "Do R U R′ U′. Check the corner. Repeat the full four moves, without changing your grip, until that corner is correctly inserted.",
        "If a white corner is trapped incorrectly below, put it at front-right and use the same sequence to lift it out; then position it above its correct home. Repeat for all four. Check the whole first layer, not just white."],
      alg: "R U R' U'", algNote: "The right-hand trigger. On a real corner, you may need several repeats.",
      question: "Where does a white-red-blue corner belong?", options: ["Anywhere on the white face", "Between white, red, and blue centers", "Next to the green center"], answer: 1,
      feedback: "You found its home: match all three colors.", badge: "Corner keeper", top: "yellow"
    },
    {
      id: "b-middle", title: "Complete the middle belt", subtitle: "Deliver the color parcels", time: "7 MIN · SECOND LAYER",
      intro: "Now place the four middle-layer edges. White stays down; look upstairs for edges with NO yellow.",
      tip: "An edge is a two-color parcel. Line up its front sticker first, then decide whether its other color belongs left or right.",
      steps: ["Use U to match a top-layer edge’s side-facing sticker with the front center. Its upward-facing color tells you which side it belongs on.",
        "If it belongs on the RIGHT: U R U′ R′ U′ F′ U F. Keep this front face fixed through all eight moves.",
        "If it belongs on the LEFT: U′ L′ U L U F U′ F′. Mirror the idea, not the letter directions.",
        "If the top has no suitable edge, use an insertion sequence to replace a wrong middle edge with a top edge, bringing the wrong one out. Repeat until the two bottom layers match their centers."],
      alg: "U R U' R' U' F' U F", algNote: "Right-side edge insertion; the left-side version is in the guide.",
      question: "Which top edge should you choose for the middle layer?", options: ["One with a yellow sticker", "One with no yellow stickers", "A three-color piece"], answer: 1,
      feedback: "Right! Yellow edges belong in the last layer.", badge: "Parcel pilot", top: "yellow"
    },
    {
      id: "b-yellow-cross", title: "Make the yellow cross", subtitle: "Switch on the sunshine", time: "5 MIN · LAST LAYER",
      intro: "Time for a yellow plus sign on top. Ignore yellow corners and the top edges’ side colors for this stage.",
      tip: "Look only at the four top EDGES. Yellow corner stickers can distract your eyes!",
      steps: ["Keep yellow up. Identify the edge pattern: a dot, a small L, a line, or a cross.",
        "For an L, hold its yellow edge arms at the BACK and LEFT. For a line, hold it horizontally from LEFT to RIGHT.",
        "Do F R U R′ U′ F′. A dot needs several passes: do it once, inspect the new pattern, and set up the L or line before the next pass.",
        "Stop when all four top edges show yellow. Their side colors don’t need to match yet. The demo is one prepared line case."],
      alg: "F R U R' U' F'", algNote: "Orient the top edges; set up the pattern before each pass.",
      question: "For the line case, how should the yellow edge line sit?", options: ["Left to right", "Front to back", "Any direction"], answer: 0,
      feedback: "Yes—hold the line left to right, then do the sequence.", badge: "Sunshine maker", top: "yellow"
    },
    {
      id: "b-yellow-edges", title: "Match the yellow edges", subtitle: "Line up the lighthouse colors", time: "6 MIN · LAST LAYER",
      intro: "Keep the yellow cross. Now line up each top edge’s other sticker with its side center.",
      tip: "Try U turns first. Count how many side stickers match their centers. A matching corner doesn’t count!",
      steps: ["With yellow up, try the four U positions to find the most matching top edges. If all four match, skip this stage.",
        "For two adjacent matched edges, hold them at BACK and RIGHT. Do R U R′ U R U2 R′, then turn U as needed to align the edges.",
        "For two opposite matched edges, hold them FRONT and BACK and do the same sequence once. Try U turns again, then set up the adjacent case.",
        "Recheck all four sides. You may need to repeat after setting up. This sequence moves corners too; that is expected—we will fix them next."],
      alg: "R U R' U R U2 R'", algNote: "Edge-positioning sequence. On your real cube, align U and recheck afterward.",
      question: "The yellow cross is made, but the side colors are wrong. What next?", options: ["Start the white cross again", "Position the yellow edges", "Peel off stickers"], answer: 1,
      feedback: "Exactly. Position the edges; never peel stickers.", badge: "Lighthouse linker", top: "yellow"
    },
    {
      id: "b-corner-places", title: "Find the corners’ homes", subtitle: "Seat the party guests", time: "6 MIN · LAST LAYER",
      intro: "A yellow corner can be in its correct place even when it is twisted. Check its THREE colors, not which way yellow points.",
      tip: "Think of a guest with the right seat but a sideways hat. Seat first. Straighten the hat in the next mission.",
      steps: ["Find a top corner whose three colors match the three centers around it. Its yellow sticker does NOT have to face up.",
        "If one corner is correctly placed, keep it at the TOP-FRONT-RIGHT. Do U R U′ L′ U R′ U′ L.",
        "If no corner is correctly placed, do the sequence once from any side, then look again and hold a correct one at top-front-right.",
        "Repeat the full sequence as needed, keeping the correct corner at top-front-right. Stop when all four corners are in their homes. Don’t turn U on its own here—it moves the homes out of alignment."],
      alg: "U R U' L' U R' U' L", algNote: "Cycle three top corners; the top-front-right corner keeps its place.",
      question: "A correctly placed corner must…", options: ["Already have yellow facing up", "Have the right three colors for that home", "Be next to any yellow edge"], answer: 1,
      feedback: "Yes! Correct place and correct twist are two different jobs.", badge: "Party planner", top: "yellow"
    },
    {
      id: "b-corner-twist", title: "The final happy twist", subtitle: "Bring your cube home", time: "7 MIN · FINISH LINE",
      intro: "Last job: turn the yellow corners the right way. The lower layers may look scrambled mid-way. Finish the whole process!",
      tip: "IMPORTANT: never rotate the whole cube in this stage. Move only U to bring each next corner to the same top-front-right working spot.",
      steps: ["Only start when all edges and corner PLACES are correct. Hold yellow up and put a twisted corner at top-front-right.",
        "Do R′ D′ R D as a complete four-move block. Repeat the block until THAT corner’s yellow sticker faces up (usually 2 or 4 blocks). Never stop halfway through a block.",
        "Use ONLY U to bring the next twisted corner to top-front-right. Keep the front face fixed. Repeat the same blocks for each twisted corner.",
        "Do not try to repair the bottom while you work! It returns when every corner is finished. Finally turn U to match the side colors. If not solved, check your grip and full blocks.",
        "Our demo is just one four-move twist block, not the whole last-corner procedure. For a full real-cube walkthrough, visit the Demo studio."],
      alg: "R' D' R D", algNote: "One twist block. The complete real-cube stage needs all corners and a final U alignment.",
      question: "How do you bring the next twisted corner into the working spot?", options: ["Rotate the whole cube", "Turn only U, keeping the same front", "Fix the bottom first"], answer: 1,
      feedback: "That’s the secret! Keep your grip and move only U between corners.", badge: "First-solve explorer", top: "yellow"
    }
  ],
  advanced: [
    {
      id: "a-cross", title: "Plan a calmer cross", subtitle: "Think first, turn second", time: "5 MIN · CFOP FOUNDATIONS",
      intro: "Already solving? Begin the CFOP bridge with planning, not a giant algorithm list. CFOP means Cross, F2L, OLL, PLL.",
      tip: "Fewer pauses are more useful than frantic turning. Untimed, accurate practice comes first.",
      steps: ["Solve the cross on the bottom. During inspection, locate the four white edges and track both colors of each.",
        "Plan two edges before turning. Gradually extend to three, then four. Watch whether a new move disturbs an already planned edge.",
        "Try your planned moves with eyes closed, then check. Reset and retry if the result differs. Do not blindfold random solves.",
        "The virtual example is a short, inverse-generated tracking drill, not an optimal cross solution. Your real cross solution depends on its scramble."],
      alg: "F2 R2", algNote: "Track two half-turns. This is a tracking exercise, not a general cross algorithm.",
      question: "What should you improve before turning faster?", options: ["Planning and fewer pauses", "Memorizing all 57 OLLs today", "Skipping the side-color check"], answer: 0,
      feedback: "Exactly. Smooth, accurate solutions make a strong foundation.", badge: "Cross navigator", top: "yellow"
    },
    {
      id: "a-f2l", title: "Pair up with intuitive F2L", subtitle: "Corners and edges are a team", time: "8 MIN · FIRST TWO LAYERS",
      intro: "F2L pairs a white corner and its matching edge, then inserts them together. Learn the idea before collecting cases.",
      tip: "Work in an empty slot. Preserve the cross and solved pairs. Every case is different; don’t apply a trigger blindly.",
      steps: ["With white down, find a white corner and the matching non-yellow edge in the top layer. Identify their shared side colors.",
        "Use top-layer moves and an empty slot to bring them together without breaking solved pairs. If they are trapped, lift them out first.",
        "A prepared pair above the front-right slot can insert with U R U′ R′. Look at the inverse-generated demo to see this one specific setup.",
        "Try the mirrored left-slot idea U′ L′ U L on your real cube. Practise recognizing and pairing slowly; a single insertion does not cover all F2L cases."],
      alg: "U R U' R'", algNote: "One prepared front-right F2L insertion—not a universal pairing recipe.",
      question: "What is the key F2L idea?", options: ["Solve a corner and matching edge together", "Solve yellow before the cross", "Use one algorithm for every case"], answer: 0,
      feedback: "Yes! Recognize, pair, then insert.", badge: "Pairing pro", top: "yellow"
    },
    {
      id: "a-oll-edges", title: "2-look OLL: the edges", subtitle: "Recognize before you react", time: "5 MIN · ORIENTATION",
      intro: "2-look OLL orients the last layer in two parts: edges first, corners second. It’s a manageable bridge to full OLL.",
      tip: "OLL changes orientation, not necessarily permutation. A fully yellow top can still have mismatched side colors.",
      steps: ["Keep your first two layers solved and yellow on top. Ignore the corners while recognizing the edge pattern.",
        "For a line across left and right, use F R U R′ U′ F′. For an L at back-left, the same sequence also works, with a possible second pass after resetting the pattern.",
        "A dot requires multiple passes with this beginner-compatible sequence. Check and set up the new pattern each time.",
        "Stop at a yellow edge cross. Learn corner cases next. Faster dedicated dot/L algorithms are optional later."],
      alg: "F R U R' U' F'", algNote: "Line-to-cross case. Reuse a skill you already know.",
      question: "Does a yellow top guarantee the whole cube is solved?", options: ["Yes, always", "No—permutation may remain", "Only on a green cube"], answer: 1,
      feedback: "Correct. OLL orients; PLL positions.", badge: "Pattern spotter", top: "yellow"
    },
    {
      id: "a-sune", title: "2-look OLL: meet Sune", subtitle: "One case, learned really well", time: "6 MIN · CORNER ORIENTATION",
      intro: "Sune is one useful OLL corner case. Learn its exact shape and setup, rather than repeating it on every pattern.",
      tip: "This is ONE of the seven 2-look OLL corner cases. A Sune algorithm alone is not a complete 2-look OLL system.",
      steps: ["You need a yellow cross and the Sune corner pattern: one yellow corner sticker faces up; the other three top corners are twisted.",
        "For this algorithm’s setup, put the single upward-yellow corner at TOP-FRONT-LEFT. The top-front-right corner’s yellow sticker faces FRONT.",
        "Do R U R′ U R U2 R′ without changing grip. In the prepared demo, it solves the corner orientation and returns the training cube to solved.",
        "If the yellow stickers don’t match this exact pattern, it is a different case (possibly anti-Sune). Inspect the demo’s flat map, and learn the other cases separately before full 2-look solves."],
      alg: "R U R' U R U2 R'", algNote: "Sune in its exact prepared case. Same moves can serve a different job in beginner edge positioning.",
      question: "Should you use Sune blindly on every yellow pattern?", options: ["Yes, as fast as possible", "No—recognize the exact case first", "Only if you skip F2L"], answer: 1,
      feedback: "Exactly. Case recognition is as important as the moves.", badge: "Sune scout", top: "yellow"
    },
    {
      id: "a-tperm", title: "PLL: the T-perm swap", subtitle: "Trade places, keep your hats", time: "8 MIN · PERMUTATION",
      intro: "PLL repositions last-layer pieces while keeping their orientation. The T-perm swaps two corners and two edges.",
      tip: "This is a single PLL drill, not the whole 2-look PLL method. Match your cube to the demo before applying it.",
      steps: ["Start with the first two layers solved and all top stickers yellow. In this prepared T-perm case, the two corners to swap are on the RIGHT; the two edges to swap are LEFT and RIGHT.",
        "Look at the side stickers in the flat map to recognize the swapped pieces. Whole-cube regrips before the algorithm are fine; do not regrip during it.",
        "Do R U R′ U′ R′ F R2 U′ R′ U′ R U R′ F′. Break it into small chunks and use the one-move demo.",
        "On a real cube, finish with U alignment if necessary. Learn a full PLL or 2-look PLL case set separately; this one case does not replace them all."],
      alg: "R U R' U' R' F R2 U' R' U' R U R' F'", algNote: "T-perm: swap the two right corners and left/right edges in this setup.",
      question: "What does PLL change?", options: ["Last-layer piece positions", "The centers’ color scheme", "Only sticker orientation"], answer: 0,
      feedback: "Right! Permutation is about positions.", badge: "Swap strategist", top: "yellow"
    },
    {
      id: "a-ua", title: "PLL: the edge carousel", subtitle: "Keep one edge, cycle three", time: "7 MIN · SMOOTH FINISHES",
      intro: "The Ua-perm cycles three top edges and leaves corners alone. Practise it smoothly rather than chasing a time limit.",
      tip: "For this Ua setup, keep the solved edge at the BACK. The inverse cycle is Ub; do not use Ua blindly for both.",
      steps: ["All corners are solved and the yellow top is oriented. One top edge is correct at the back; front, right, and left edges need cycling.",
        "Compare your side colors with the demo’s start state. This Ua algorithm sends front → right → left → front. The reverse direction is a different case.",
        "Do R U′ R U R U R U′ R′ U′ R2. Check each move slowly, then work on comfortable finger tricks.",
        "Try three accurate repetitions with a pause between drills. After three wins, take a stretch break. When learning real solves, compare your own average over several solves—not anyone else’s best time."],
      alg: "R U' R U R U R U' R' U' R2", algNote: "Ua-perm in one prepared setup; solved edge at the back.",
      question: "What is a healthy next goal?", options: ["Never stop until you beat a record", "Three accurate, smooth drills, then a break", "Ignore accuracy and turn harder"], answer: 1,
      feedback: "Great choice. Consistency, comfort, and breaks help learning stick.", badge: "Smooth finisher", top: "yellow"
    }
  ]
};

const adventures = [
  { id: "garden", icon: "✿", title: "The moonflower garden", level: "BEGINNER · 1 MOVE", lesson: "b-cross", story: "The moonflowers have lost a white petal! Help Rodney turn the front face twice and bring the flower’s colors home.", alg: "F2", top: "white" },
  { id: "robot", icon: "⚙", title: "Robot repair shop", level: "BEGINNER · 4 MOVES", lesson: "b-corners", story: "Bleep’s right arm is all mixed up. A careful right-hand trigger will reconnect the wires. Say each move aloud as you work.", alg: "R U R' U'", top: "yellow" },
  { id: "sun", icon: "☀", title: "Sunshine rescue", level: "BEGINNER · 6 MOVES", lesson: "b-yellow-cross", story: "Clouds have hidden the sunshine. Restore this prepared line-to-cross case with six patient moves.", alg: "F R U R' U' F'", top: "yellow" },
  { id: "post", icon: "✉", title: "Rainbow delivery", level: "BEGINNER · 8 MOVES", lesson: "b-middle", story: "A two-color parcel needs its middle-layer home on the right. Follow the delivery route and restore the cube.", alg: "U R U' R' U' F' U F", top: "yellow" },
  { id: "dragon", icon: "♜", title: "The dragon’s treasure", level: "LEVEL UP · 7 MOVES", lesson: "a-sune", story: "A friendly dragon has locked its chest with the Sune pattern. Recognize the corners, follow the seven moves, and reveal the treasure.", alg: "R U R' U R U2 R'", top: "yellow" },
  { id: "space", icon: "✧", title: "Space station shuffle", level: "LEVEL UP · 14 MOVES", lesson: "a-tperm", story: "Two astronauts and two cargo pods have swapped docking bays. The T-perm puts everybody back where they belong.", alg: "R U R' U' R' F R2 U' R' U' R U R' F'", top: "yellow" }
];
const worlds = {
  beginner: [
    { name: "Sunflower Meadow", icon: "✿", color: "#f6df9a", ids: ["b-meet", "b-cross"], postcard: "The moonflowers are blooming again. You gave the meadow its first splash of color!", stories: ["The meadow’s tiny creatures need a color detective. Find their center-color compass before your first twist.", "Four moonflower petals are missing! Learn the white cross, then bring one practice petal home."] },
    { name: "Robot Rainbow Town", icon: "⚙", color: "#c7e4d4", ids: ["b-corners", "b-middle"], postcard: "Bleep and the rainbow delivery robots are ready to roll. Every color parcel has a home!", stories: ["Bleep’s workshop has four empty corner sockets. Help each three-color corner find the right home.", "The rainbow post office is sorting two-color parcels. Learn to send a middle-layer edge to its matching address."] },
    { name: "Sunshine Sky Islands", icon: "☀", color: "#cde8f3", ids: ["b-yellow-cross", "b-yellow-edges"], postcard: "The cloud bridges glow with sunshine. The sky island lighthouses shine in matching colors!", stories: ["A cloud has dimmed the sky islands. Spot the yellow edge pattern and switch on a little sunshine.", "The island lighthouses are shining the wrong colors. Match the top edges to guide the flying boats home."] },
    { name: "Crystal Color Castle", icon: "♜", color: "#e5d4f1", ids: ["b-corner-places", "b-corner-twist"], postcard: "The crystal castle sparkles! You’ve explored every stage of the beginner trail.", stories: ["The castle guests have mixed up their seats! Match each corner’s three colors before straightening its yellow hat.", "The crystal crown needs its final careful twists. Keep your grip, finish each block, and bring the colors home."] }
  ],
  advanced: [
    { name: "Explorer Launchpad", icon: "✧", color: "#cde8f3", ids: ["a-cross", "a-f2l"], postcard: "The launch team is ready! You’ve practised planning and pairing with a calmer rhythm.", stories: ["Your rocket crew needs a thoughtful navigator. Plan the cross route before touching the controls.", "Two crew members work best together. Pair a corner with its edge and guide the team into an empty F2L slot."] },
    { name: "Friendly Dragon Peak", icon: "♜", color: "#f4d9b5", ids: ["a-oll-edges", "a-sune"], postcard: "The friendly dragon shared its pattern treasure. Recognition comes before reaction!", stories: ["The dragon’s lanterns are dim. Recognize the edge pattern and light the yellow cross.", "A Sune-shaped lock guards a treasure chest. Study the exact corner pattern before trying the seven-move key."] },
    { name: "Starship Color Station", icon: "★", color: "#e2d7f5", ids: ["a-tperm", "a-ua"], postcard: "The astronauts and cargo pods are safely docked. You’ve explored every level-up mission!", stories: ["Two astronauts and two cargo pods have swapped bays. The prepared T-perm mission puts them back.", "Three satellite pods need a carousel ride. Keep the back edge steady and practise a smooth Ua finish."] }
  ]
};
function worldProgress(world, completed) {
  const count = world.ids.filter(id => completed.includes(id)).length;
  return { count, complete: count === world.ids.length };
}
function nextMissionIndex(trail, completed) {
  return trail.findIndex(lesson => !completed.includes(lesson.id));
}
function mysteryCandidates(trail, completed) {
  const eligible = adventures.filter(adventure => adventure.lesson.startsWith(trail === "beginner" ? "b-" : "a-"));
  const fresh = eligible.filter(adventure => !completed.includes(adventure.id));
  return fresh.length ? fresh : eligible;
}
function cartoonMarkup(world) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 220" role="img" aria-label="Two original cartoon cube buddies cheering in ${world.name}">
    <rect width="340" height="220" rx="24" fill="#f7f8ef"/>
    <circle cx="281" cy="45" r="24" fill="${world.color}"/><path d="M20 168 Q170 125 320 170 L340 220 H0Z" fill="${world.color}"/>
    <g fill="#fff" opacity=".9"><ellipse cx="65" cy="38" rx="29" ry="12"/><ellipse cx="82" cy="29" rx="17" ry="12"/><ellipse cx="224" cy="67" rx="24" ry="10"/></g>
    <g class="cartoon-hop"><path d="M87 155 L80 184 M140 155 L148 184" stroke="#355f4c" stroke-width="11" stroke-linecap="round"/>
    <path d="M62 113 Q38 98 40 78 M161 113 Q184 94 180 72" fill="none" stroke="#355f4c" stroke-width="9" stroke-linecap="round"/>
    <rect x="62" y="70" width="101" height="95" rx="18" fill="#f3ce64" stroke="#355f4c" stroke-width="4"/>
    <path d="M96 73 V162 M130 73 V162 M65 103 H160 M65 135 H160" stroke="#d8b044" stroke-width="3"/>
    <ellipse cx="94" cy="111" rx="7" ry="10" fill="#243b38"/><ellipse cx="132" cy="111" rx="7" ry="10" fill="#243b38"/>
    <circle cx="91" cy="107" r="2.5" fill="#fff"/><circle cx="129" cy="107" r="2.5" fill="#fff"/>
    <path d="M99 131 Q113 145 128 130" fill="none" stroke="#243b38" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="80" cy="126" rx="7" ry="4" fill="#e98c73"/><ellipse cx="145" cy="126" rx="7" ry="4" fill="#e98c73"/></g>
    <g><path d="M243 80 V61" stroke="#4a7992" stroke-width="4"/><circle cx="243" cy="58" r="6" fill="#e48f77"/>
    <rect x="207" y="81" width="76" height="68" rx="21" fill="#a8d8e5" stroke="#4a7992" stroke-width="4"/>
    <circle cx="229" cy="108" r="9" fill="#fff"/><circle cx="260" cy="108" r="9" fill="#fff"/><circle cx="231" cy="108" r="4" fill="#243b38"/><circle cx="258" cy="108" r="4" fill="#243b38"/>
    <path d="M235 129 Q244 137 254 129" fill="none" stroke="#243b38" stroke-width="3" stroke-linecap="round"/>
    <rect x="215" y="151" width="60" height="24" rx="9" fill="#78b7cb"/><circle cx="222" cy="180" r="9" fill="#4a7992"/><circle cx="269" cy="180" r="9" fill="#4a7992"/>
    <path class="cartoon-wave" d="M207 112 Q187 94 195 78" fill="none" stroke="#4a7992" stroke-width="7" stroke-linecap="round"/><path d="M285 112 L301 99" stroke="#4a7992" stroke-width="7" stroke-linecap="round"/></g>
    <g fill="#bc813e"><path d="M178 26 l4 9 10 2 -8 6 1 10 -7 -5 -8 5 1 -10 -8 -6 11 -2Z"/><text x="24" y="65" font-size="23">${world.icon}</text><text x="299" y="146" font-size="23">✧</text></g>
  </svg>`;
}
const twistBlock = "R' D' R D";
// Short "one idea" steps. Each has its own demo: [words, moves shown on the cube, optional camera view].
const quickSteps = {
  "b-meet": [["Centers never move. They name each side.", "U U'"], ["Hold it: white on top, green in front.", "", "front"], ["R = right side turns up, away from you.", "R"], ["R′ goes back. R2 = two turns.", "R' R2 R'"]],
  "b-cross": [["Find a white edge. It has 2 colors.", "", "net"], ["Spin the bottom until it’s under its color.", "D"], ["Turn that side twice. Pop! It’s home.", "F2"], ["Do all 4. Sides must match too!", "F2 R2 B2 L2"]],
  "b-corners": [["White goes on the bottom now.", "", "bottom"], ["Put a white corner above its home.", "U"], ["R U R′ U′… repeat until it fits!", "R U R' U' R U R' U'"], ["Stuck corner? R U R′ U′ pops it out.", "R U R' U'"]],
  "b-middle": [["Find a top edge with no yellow.", "", "net"], ["Spin the top to match the front color.", "U"], ["Goes right? Watch this!", "U R U' R' U' F' U F"], ["Goes left? Mirror it!", "U' L' U L U F U' F'"]],
  "b-yellow-cross": [["Look at the top edges only.", "", "front"], ["Do F R U R′ U′ F′.", "F R U R' U' F'"], ["No + yet? Do it again!", "F R U R' U' F' U F R U R' U' F'"]],
  "b-yellow-edges": [["Spin the top. Count matching sides.", "U U U U"], ["Do R U R′ U R U2 R′.", "R U R' U R U2 R'"], ["Spin the top to line up.", "U"]],
  "b-corner-places": [["Find a corner with its 3 colors home.", "", "net"], ["Keep it front-right. Do this!", "U R U' L' U R' U' L"], ["Repeat until all corners are home.", "U R U' L' U R' U' L U R U' L' U R' U' L"]],
  "b-corner-twist": [["Twisted corner goes front-right-top.", "", "front"], ["R′ D′ R D until yellow is up.", `${twistBlock} ${twistBlock}`], ["Next corner: turn ONLY the top.", "U"], ["Messy bottom? Keep going. It fixes itself!", `${twistBlock} ${twistBlock} U ${twistBlock} ${twistBlock} ${twistBlock} ${twistBlock} U'`]],
  "a-cross": [["Plan first. Turn second.", "", "bottom"], ["Track 2 edges in your head.", "F2 R2"], ["Then all 4!", "F2 R2 B2 L2"]],
  "a-f2l": [["Find a corner and its edge buddy.", "", "net"], ["Right slot: U R U′ R′", "U R U' R'"], ["Left slot: U′ L′ U L", "U' L' U L"]],
  "a-oll-edges": [["Look at the top edges only.", "", "front"], ["F R U R′ U′ F′ makes the +.", "F R U R' U' F'"]],
  "a-sune": [["One yellow corner up, front-left.", "", "front"], ["Sune: R U R′ U R U2 R′", "R U R' U R U2 R'"]],
  "a-tperm": [["Spot the swap on the right.", "", "net"], ["Part 1: R U R′ U′ R′ F", "R U R' U' R' F"], ["Part 2: R2 U′ R′ U′ R U R′ F′", "R2 U' R' U' R U R' F'"], ["All together: T-perm!", "R U R' U' R' F R2 U' R' U' R U R' F'"]],
  "a-ua": [["Solved edge at the back.", "", "back"], ["Ua-perm: three edges take a ride!", "R U' R U R U R U' R' U' R2"]]
};
// Tips & tricks "video": every chapter starts from a solved, white-on-top cube.
const tipChapters = [
  { title: "Hold it right", caption: "White on top. Green in front. Keep this grip!", moves: "", spin: true, hold: 4200 },
  { title: "R and R′", caption: "R goes up. R′ comes back down.", moves: "R R'", speed: 1000 },
  { title: "Magic undo", caption: "Oops? Do it backwards, the other way!", moves: "R U F F' U' R'", speed: 800 },
  { title: "The 6× trick", caption: "R U R′ U′ six times… solved again!", moves: Array(6).fill("R U R' U'").join(" "), speed: 280 },
  { title: "Flat map", caption: "Lost? The flat map shows all 6 sides.", moves: "R U U' R'", view: "net", speed: 1000 },
  { title: "Centers are bosses", caption: "Centers never move. Match pieces to them!", moves: "U D' U' D", speed: 850 },
  { title: "Slow is smooth", caption: "Slow and smooth beats fast and messy!", moves: "R U R' U' U R U' R'", speed: 1300 }
];
const STORAGE_KEY = "cubequest-progress-v1";
let progress = { completed: [], quizzes: [], drills: [], adventures: [], path: "beginner", buddy: "Rodney" };
let storageWarning = "";
try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const data = JSON.parse(saved);
    const known = Object.values(lessons).flat().map(l => l.id);
    if (!data || typeof data !== "object" || !["completed", "quizzes", "drills", "adventures"].every(key => Array.isArray(data[key]) && data[key].every(id => typeof id === "string"))) throw new Error("Invalid progress data");
    progress = {
      completed: data.completed.filter(id => known.includes(id)),
      quizzes: data.quizzes.filter(id => known.includes(id)),
      drills: data.drills.filter(id => known.includes(id)),
      adventures: data.adventures.filter(id => adventures.some(a => a.id === id)),
      path: data.path === "advanced" ? "advanced" : "beginner",
      buddy: data.buddy === "Luca" ? "Luca" : "Rodney"
    };
  }
} catch (error) {
  console.warn("Rodney & Luca Cube World could not load progress:", error);
  storageWarning = "Saved progress could not be loaded. You can still play; check browser storage settings.";
}
let path = progress.path, lessonIndex = 0, view = "learn";
const cube = new Cube();
const renderer = new Renderer($("cube-canvas"), cube);
let sequence = [], demoIndex = 0, playing = false, practice = false, busy = false, runId = 0;
let history = [], practiceSequence = [], activeAdventure = null, pendingAdventure = null, freePlay = false;
let recording = false, videoUrl = null, winsThisVisit = 0, toastTimer;
const watched = new Set();
let confettiTimer;
let instructionIndex = 0, visualMode = true, milestone = null, victoryScene = null, milestoneTimers = [];
let currentDemo = { alg: "" };
let practiceRecorder = null, practiceStream = null, practiceRecordingTimer;
let practiceRecording = false;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const currentLesson = () => lessons[path][lessonIndex];
const displayMove = move => move.replace("'", "′");
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

function toast(message, celebrate = false) {
  clearTimeout(toastTimer);
  $("toast").textContent = message;
  $("toast").classList.toggle("celebrate", celebrate);
  $("toast").hidden = false;
  toastTimer = setTimeout(() => { $("toast").hidden = true; }, 5500);
}
function save() {
  progress.path = path;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }
  catch (error) {
    console.warn("Rodney & Luca Cube World could not save progress:", error);
    toast("Your browser couldn’t save progress. Keep playing, but progress may disappear when you close this page.");
  }
}
function addOnce(list, id) { if (!list.includes(id)) list.push(id); }
function stars() { return new Set([...progress.completed, ...progress.adventures]).size; }
function updateProgress() {
  $("star-total").textContent = stars();
  const count = lessons[path].filter(l => progress.completed.includes(l.id)).length;
  $("trail-count").textContent = `${count} / ${lessons[path].length}`;
  $("trail-progress").style.width = `${count / lessons[path].length * 100}%`;
  document.querySelectorAll(".lesson-link").forEach(button => {
    const done = progress.completed.includes(button.dataset.id);
    button.classList.toggle("complete", done);
    button.querySelector(".step-circle").textContent = done ? "✓" : Number(button.dataset.index) + 1;
    button.setAttribute("aria-label", `${button.querySelector("strong").textContent}${done ? ", completed" : ""}`);
  });
  const lesson = currentLesson();
  $("completion-status").textContent = progress.completed.includes(lesson.id) ? "★ Mission complete. Revisit anytime!" :
    progress.quizzes.includes(lesson.id) ? "Knowledge check done. Restore the practice cube to earn your star." :
      progress.drills.includes(lesson.id) ? "Practice done. Answer the tiny check to earn your star." : "Restore the practice cube + answer the tiny check to earn a star.";
  $("objective-watch").textContent = watched.has(lesson.id) ? "✓ Moves explored" : "① Discover the moves";
  $("objective-practice").textContent = progress.drills.includes(lesson.id) ? "✓ Practice restored" : "② Restore the practice cube";
  $("objective-quiz").textContent = progress.quizzes.includes(lesson.id) ? "✓ Riddle cracked" : "③ Crack the tiny riddle";
  $("objective-watch").classList.toggle("done", watched.has(lesson.id));
  $("objective-practice").classList.toggle("done", progress.drills.includes(lesson.id));
  $("objective-quiz").classList.toggle("done", progress.quizzes.includes(lesson.id));
  renderJourney();
}
function renderJourney() {
  const world = worlds[path].find(item => item.ids.includes(currentLesson().id));
  const position = world.ids.indexOf(currentLesson().id);
  const first = nextMissionIndex(lessons[path], progress.completed);
  $("resume-journey").textContent = first < 0 ? "Trail complete! Play a story ↗" : progress.completed.some(id => lessons[path].some(l => l.id === id)) ? "Continue my expedition →" : "Start my expedition →";
  $("journey-intro").textContent = path === "beginner" ? "Four friendly worlds. Eight small missions. Bring the colors back!" : "Three new worlds. Six focused missions. Fly toward smoother solves!";
  $("world-map").classList.toggle("three-worlds", path === "advanced");
  $("world-map").replaceChildren();
  worlds[path].forEach((item, index) => {
    const status = worldProgress(item, progress.completed);
    const button = document.createElement("button");
    button.className = `world-stop${item === world ? " current" : ""}${status.complete ? " complete" : ""}`;
    button.style.setProperty("--world-color", item.color);
    button.setAttribute("aria-current", item === world ? "location" : "false");
    button.setAttribute("aria-label", `${item.name}, ${status.count} of ${item.ids.length} missions complete${status.complete ? ", postcard collected" : ""}`);
    const art = document.createElement("span"); art.className = "world-art"; art.textContent = item.icon; art.setAttribute("aria-hidden", "true");
    const title = document.createElement("strong"); title.textContent = item.name;
    const number = document.createElement("small"); number.textContent = `WORLD ${index + 1} · ${status.count} / ${item.ids.length} missions`;
    const state = document.createElement("span"); state.className = "world-state";
    state.textContent = status.complete ? "✓ Postcard collected" : item === world ? "You are exploring here" : "Ready to explore →";
    button.append(art, title, number, state);
    button.addEventListener("click", () => {
      if (recording || practiceRecording) { toast("Stop and save your recording before changing worlds."); return; }
      const next = item.ids.find(id => !progress.completed.includes(id)) || item.ids[0];
      lessonIndex = lessons[path].findIndex(lesson => lesson.id === next);
      renderLesson();
      $("journey-story").scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth", block: "start" });
    });
    $("world-map").append(button);
  });
  $("story-cartoon").innerHTML = cartoonMarkup(world);
  $("story-location").textContent = `${world.name} · CHAPTER ${position + 1}`;
  $("story-title").textContent = progress.completed.includes(currentLesson().id) ? "You brought a little color back!" : `${progress.buddy}’s mission briefing`;
  $("story-copy").textContent = progress.completed.includes(currentLesson().id) ? `${currentLesson().badge} earned! Revisit this skill, or continue your expedition. ${worldProgress(world, progress.completed).complete ? world.postcard : "One more mission in this world earns its postcard."}` : world.stories[position];
  $("coach-label").textContent = `${progress.buddy}’s ${progress.buddy === "Luca" ? "clever clue" : "explorer tip"}`;
  document.querySelector(".coach-avatar").textContent = progress.buddy === "Luca" ? "⚙" : "◕";
  document.querySelectorAll("[data-buddy]").forEach(button => button.setAttribute("aria-pressed", button.dataset.buddy === progress.buddy));
}
function celebrateWin(title, copy) {
  victoryScene = { world: worlds[path].find(item => item.ids.includes(currentLesson().id)), title, copy };
  $("victory-title").textContent = title; $("victory-copy").textContent = copy; $("victory-card").hidden = false;
  if (reducedMotion.matches) return;
  clearTimeout(confettiTimer); $("confetti").replaceChildren();
  const colors = ["#e6ab52", "#75b994", "#91b9d9", "#c49ddc", "#e48f77"];
  for (let index = 0; index < 28; index++) {
    const piece = document.createElement("i");
    piece.style.setProperty("--confetti-left", `${index / 28 * 100}%`);
    piece.style.setProperty("--confetti-delay", `${index % 5 * .07}s`);
    piece.style.setProperty("--confetti-color", colors[index % colors.length]);
    $("confetti").append(piece);
  }
  confettiTimer = setTimeout(() => $("confetti").replaceChildren(), 3000);
}
function checkLessonComplete() {
  const lesson = currentLesson();
  if (progress.quizzes.includes(lesson.id) && progress.drills.includes(lesson.id) && !progress.completed.includes(lesson.id)) {
    addOnce(progress.completed, lesson.id);
    save();
    toast(`★ ${lesson.badge}! You earned a mission star.`, true);
    const world = worlds[path].find(item => item.ids.includes(lesson.id));
    celebrateWin(`${lesson.badge}!`, worldProgress(world, progress.completed).complete ? `Postcard collected: ${world.name}. ${world.postcard}` : `${progress.buddy} says: “That’s real progress! One more mission earns this world’s postcard.”`);
  }
  updateProgress();
}
function setView(next, scroll = true) {
  if (recording || practiceRecording) { toast("Stop and save your recording before leaving this view."); return; }
  stopDemo();
  view = next;
  if (next !== "videos" && tips.playing) pauseTips();
  ["learn", "play", "videos"].forEach(name => {
    $(`${name}-view`).hidden = name !== next;
    document.querySelector(`[data-view="${name}"]`).classList.toggle("active", name === next);
    document.querySelector(`[data-view="${name}"]`).setAttribute("aria-current", name === next ? "page" : "false");
  });
  if (scroll) $(`${next}-view`).scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth", block: "start" });
}
function setPath(next) {
  if (recording || practiceRecording) { toast("Stop and save your recording before changing trails."); return; }
  path = next; lessonIndex = Math.max(0, nextMissionIndex(lessons[path], progress.completed)); save();
  renderLesson(); setView("learn", false);
}
function setGrip(top) {
  cube.reset(top !== "yellow");
  $("cube-canvas").setAttribute("aria-label", `Interactive cube, ${top} on top and green in front. Drag to orbit or use view buttons; use move buttons to turn faces.`);
  const key = document.querySelector(".orientation-key");
  key.replaceChildren();
  [["U · top", top === "yellow" ? "#ffd23f" : "#ffffff"], ["F · front", "#1fbf6a"], ["R · right", top === "yellow" ? "#ff9a1f" : "#ff4d4d"]].forEach(([label, color]) => {
    const span = document.createElement("span"), dot = document.createElement("i");
    dot.style.background = color; span.append(dot, document.createTextNode(label)); key.append(span);
  });
}
function renderLesson() {
  stopDemo(); practice = false; freePlay = false; activeAdventure = null; history = [];
  $("victory-card").hidden = true;
  instructionIndex = 0; renderInstruction();
  const lesson = currentLesson();
  currentDemo = { alg: lesson.alg }; sequence = moves(lesson.alg); demoIndex = 0;
  $("beginner-path").classList.toggle("selected", path === "beginner");
  $("advanced-path").classList.toggle("selected", path === "advanced");
  $("beginner-path").setAttribute("aria-pressed", path === "beginner");
  $("advanced-path").setAttribute("aria-pressed", path === "advanced");
  $("trail-kicker").textContent = path === "beginner" ? "THE BEGINNER TRAIL" : "THE LEVEL-UP TRAIL";
  $("trail-title").textContent = path === "beginner" ? "Your first solve starts here." : "Less rushing. More smooth moves.";
  $("lesson-list").replaceChildren();
  lessons[path].forEach((item, index) => {
    const button = document.createElement("button");
    button.className = `lesson-link${index === lessonIndex ? " active" : ""}`;
    button.dataset.id = item.id; button.dataset.index = index;
    button.setAttribute("aria-current", index === lessonIndex ? "step" : "false");
    const circle = document.createElement("span"); circle.className = "step-circle";
    const copy = document.createElement("span"), title = document.createElement("strong"), subtitle = document.createElement("small");
    title.textContent = item.title; subtitle.textContent = item.subtitle; copy.append(title, subtitle);
    const arrow = document.createElement("span"); arrow.className = "step-arrow"; arrow.textContent = "›"; arrow.setAttribute("aria-hidden", "true");
    button.append(circle, copy, arrow);
    button.addEventListener("click", () => {
      if (recording || practiceRecording) { toast("Stop and save your recording before changing missions."); return; }
      lessonIndex = index; renderLesson();
    });
    $("lesson-list").append(button);
  });
  $("lesson-number").textContent = `MISSION ${String(lessonIndex + 1).padStart(2, "0")}`;
  $("lesson-time").textContent = lesson.time;
  $("lesson-title").textContent = lesson.title;
  $("lesson-intro").textContent = lesson.intro;
  $("lesson-tip").textContent = lesson.tip;
  $("lesson-steps").replaceChildren();
  lesson.steps.forEach(text => { const li = document.createElement("li"); li.textContent = text; $("lesson-steps").append(li); });
  $("algorithm-description").textContent = lesson.algNote;
  $("practice-controls").hidden = true;
  document.querySelector(".practice-bar").hidden = false;
  $("quiz-box").hidden = false;
  $("quiz-question").textContent = lesson.question;
  $("quiz-feedback").textContent = progress.quizzes.includes(lesson.id) ? "✓ You’ve already answered this. Practise again anytime!" : "";
  $("quiz-options").replaceChildren();
  lesson.options.forEach((text, index) => {
    const button = document.createElement("button"); button.className = "quiz-option"; button.textContent = text;
    if (progress.quizzes.includes(lesson.id) && index === lesson.answer) button.classList.add("correct");
    button.addEventListener("click", () => {
      if (index === lesson.answer) {
        button.classList.add("correct"); $("quiz-feedback").textContent = lesson.feedback;
        addOnce(progress.quizzes, lesson.id); save(); checkLessonComplete();
      } else {
        button.classList.add("incorrect"); $("quiz-feedback").textContent = `Good try! Read ${progress.buddy}’s clue and the steps, then choose again. No stars lost.`;
      }
    });
    $("quiz-options").append(button);
  });
  $("next-lesson").textContent = lessonIndex === lessons[path].length - 1 ? "Explore adventures ↗" : "Next mission →";
  resetDemo();
  updateProgress();
}
function renderChips(index = -1) {
  $("algorithm").replaceChildren();
  const list = practice ? practiceSequence : sequence;
  list.forEach((move, i) => {
    const chip = document.createElement("span"); chip.className = "move-chip";
    chip.textContent = displayMove(move);
    chip.classList.toggle("current", i === index);
    chip.classList.toggle("finished", !practice && i < demoIndex);
    $("algorithm").append(chip);
  });
}
function stopDemo() {
  runId++; playing = false; busy = false; renderer.animation = null;
  $("demo-play").textContent = "▶ Play demo";
  updateControlState();
  renderer.draw();
}
function updateControlState() {
  const demoOnly = !practice && !recording && !practiceRecording;
  $("demo-play").disabled = !demoOnly || (busy && !playing);
  $("demo-step").disabled = !demoOnly || busy || playing || demoIndex >= sequence.length;
  $("demo-reset").disabled = recording || practiceRecording;
  $("start-practice").disabled = recording || practiceRecording;
  $("demo-speed").disabled = recording;
  document.querySelectorAll("#move-buttons button").forEach(button => { button.disabled = !practice || busy || recording; });
  document.querySelectorAll(".practice-actions button").forEach(button => { button.disabled = busy || recording; });
  $("hint-move").disabled = !practice || busy || recording;
  $("undo-move").disabled = busy || recording || !history.length;
  $("next-lesson").disabled = recording || practiceRecording;
  $("record-practice").disabled = recording || busy;
}
function applyDemoView(view) {
  if (view === "net") { renderer.net = true; renderer.draw(); }
  else if (view === "back") renderer.view(Math.PI - .58, .48);
  else if (view === "bottom") renderer.view(-.58, -.65);
  else renderer.view();
  $("view-net").setAttribute("aria-pressed", String(view === "net"));
}
function resetDemo() {
  if (recording || practiceRecording) return;
  stopDemo(); practice = false; freePlay = false; activeAdventure = null; demoIndex = 0; history = [];
  sequence = moves(currentDemo.alg);
  $("practice-controls").hidden = true;
  $("quiz-box").hidden = false;
  document.querySelector(".practice-bar").hidden = false;
  $("stage-label").textContent = currentDemo.label || "Watch it click";
  setGrip(currentLesson().top); cube.apply(inverse(sequence));
  renderer.caption = currentDemo.caption || ""; applyDemoView(currentDemo.view);
  renderChips();
  $("demo-status").textContent = sequence.length ? `Ready! ${sequence.length} move${sequence.length === 1 ? "" : "s"} to watch. Press Play ▶` : "Look at the cube! 👀 Drag it to look around.";
  updateControlState();
}
function showStep(autoplay = true) {
  if (recording || practiceRecording) { toast("Finish your current recording first."); return; }
  const [text, alg, view] = quickSteps[currentLesson().id][instructionIndex];
  currentDemo = { alg, view, caption: text, label: `Step ${instructionIndex + 1} demo` };
  resetDemo();
  if (autoplay && sequence.length) playDemo();
  const canvas = $("cube-canvas");
  if (typeof canvas.getBoundingClientRect === "function") {
    const box = canvas.getBoundingClientRect();
    if (box.top < 0 || box.bottom > window.innerHeight) canvas.scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth", block: "center" });
  }
}
async function animatedTurn(move, duration, token) {
  const parsed = CubeEngine.parse(move), start = performance.now();
  busy = true; updateControlState();
  await new Promise(resolve => {
    function frame(now) {
      if (token !== runId) { resolve(); return; }
      const t = duration ? Math.min(1, (now - start) / duration) : 1;
      renderer.animation = { axis: parsed.axis, layer: parsed.layer, angle: parsed.angle * (t * t * (3 - 2 * t)) };
      renderer.draw();
      if (t < 1) requestAnimationFrame(frame);
      else { renderer.animation = null; cube.turn(move); renderer.draw(); resolve(); }
    }
    requestAnimationFrame(frame);
  });
  if (token === runId) { busy = false; updateControlState(); }
}
async function demoStep(token = runId) {
  if (practice || busy || demoIndex >= sequence.length) return;
  const index = demoIndex, move = sequence[index];
  renderChips(index); renderer.caption = `Move ${index + 1}/${sequence.length}: ${displayMove(move)}`;
  $("demo-status").textContent = `${displayMove(move)} · ${moveDescription(move)} (${index + 1} of ${sequence.length})`;
  await animatedTurn(move, reducedMotion.matches ? 0 : Math.min(Number($("demo-speed").value) * .55, 700), token);
  if (token !== runId) return;
  demoIndex++; renderChips();
  if (demoIndex === sequence.length) {
    renderer.caption = "Demo complete · Now try it yourself"; renderer.draw();
    $("demo-status").textContent = "Done! 🎉 Now you try it — press “Try this move”.";
    watched.add(currentLesson().id); updateProgress();
  }
  updateControlState();
}
function moveDescription(move) {
  const face = { R: "Right", L: "Left", U: "Top", D: "Bottom", F: "Front", B: "Back" }[move[0]];
  return `${face} face, ${move.endsWith("2") ? "half-turn" : move.endsWith("'") ? "counterclockwise" : "clockwise viewed from that face"}`;
}
async function playDemo() {
  if (playing) { stopDemo(); $("demo-status").textContent = "Paused. Continue with Play or One move."; return; }
  if (busy || practice || recording || practiceRecording) return;
  if (demoIndex === sequence.length) resetDemo();
  playing = true; const token = runId;
  $("demo-play").textContent = "Ⅱ Pause"; updateControlState();
  while (playing && token === runId && demoIndex < sequence.length) {
    await demoStep(token);
    if (token !== runId) return;
    await wait(Number($("demo-speed").value) * .45);
  }
  if (token === runId) { playing = false; $("demo-play").textContent = "↺ Replay demo"; updateControlState(); }
}
function startPractice(adventure = null, sandbox = false) {
  if (recording) return;
  stopDemo(); practice = true; freePlay = sandbox; activeAdventure = adventure; history = [];
  practiceSequence = adventure ? moves(adventure.alg) : moves(currentLesson().alg);
  setGrip(adventure ? adventure.top : currentLesson().top);
  if (!sandbox) cube.apply(inverse(practiceSequence));
  renderer.caption = ""; renderer.view(); $("view-net").setAttribute("aria-pressed", "false");
  $("practice-controls").hidden = false;
  document.querySelector(".practice-bar").hidden = true;
  $("stage-label").textContent = sandbox ? "Free play" : adventure ? adventure.title : "Your turn, explorer!";
  $("demo-status").textContent = sandbox ? "Explore freely. No star or auto-solver here." : "Restore this mini-drill. Any correct solution counts.";
  $("practice-status").textContent = sandbox ? "Start solved. Try a few turns, then undo them." : "You’ve got this! Use the move buttons. Undo is always okay.";
  document.querySelector(".practice-instruction").textContent = sandbox ? "Twist anything! Undo or Start over anytime. 🌀" :
    adventure ? adventure.story : "Fix this practice puzzle to win a star! ⭐";
  $("quiz-box").hidden = sandbox;
  $("hint-move").hidden = sandbox;
  renderChips(); updateControlState();
}
async function turnPractice(move, undo = false) {
  if (!practice || busy || recording) return;
  const token = runId;
  renderer.caption = `${progress.buddy}’s practice · ${undo ? "Undo" : "Try"} ${displayMove(move)}`;
  await animatedTurn(move, reducedMotion.matches ? 0 : 200, token);
  if (token !== runId) return;
  if (!undo) history.push(move);
  updateControlState();
  if (!freePlay && cube.isSolved()) {
    const newAdventureWin = activeAdventure && !progress.adventures.includes(activeAdventure.id);
    if (activeAdventure) addOnce(progress.adventures, activeAdventure.id);
    else addOnce(progress.drills, currentLesson().id);
    save(); checkLessonComplete(); winsThisVisit++;
    $("practice-status").textContent = `★ Restored in ${history.length} move${history.length === 1 ? "" : "s"}! ${activeAdventure ? "Adventure complete." : "Great practice. Try the knowledge check too."}`;
    if (activeAdventure) {
      toast(newAdventureWin ? `★ ${activeAdventure.title} complete! Adventure star earned.` : "Lovely work! You restored this adventure again.", true);
      if (newAdventureWin) celebrateWin(`${activeAdventure.title} restored!`, `${progress.buddy} says: “You saved the day! Your story star is in your passport.”`);
      renderAdventures();
    }
    else toast("You restored the practice cube! Real skill, one little win at a time.", true);
    if (winsThisVisit === 3) toast("Three practice wins! Time for a stretch and a sip of water. Your progress will wait for you.", true);
    renderer.caption = "Restored! One little win at a time."; renderer.draw();
    if (practiceRecording) { clearTimeout(practiceRecordingTimer); practiceRecordingTimer = setTimeout(stopPracticeRecording, 900); }
    practice = false; demoIndex = sequence.length; updateControlState();
  } else $("practice-status").textContent = `${history.length} move${history.length === 1 ? "" : "s"} tried. ${freePlay && cube.isSolved() ? "Back to solved!" : "Keep exploring—Undo can help."}`;
}
function hint() {
  const prefix = history.every((move, index) => move === practiceSequence[index]);
  if (prefix && history.length < practiceSequence.length) {
    const next = practiceSequence[history.length]; renderChips(history.length);
    $("practice-status").textContent = `${progress.buddy}’s hint: ${displayMove(next)} next. ${moveDescription(next)}.`;
  } else {
    const undoMoves = inverse(history).map(displayMove).join(" ");
    $("practice-status").textContent = `You’ve taken a different route. That’s okay! Undo your moves (${undoMoves || "none"}), or Start over, then follow the demo sequence.`;
  }
}
function renderAdventures() {
  $("adventure-grid").replaceChildren();
  adventures.forEach(adventure => {
    const done = progress.adventures.includes(adventure.id);
    const card = document.createElement("article"); card.className = `adventure-card${done ? " solved" : ""}`;
    const icon = document.createElement("span"); icon.className = "adventure-icon"; icon.textContent = adventure.icon; icon.setAttribute("aria-hidden", "true");
    const level = document.createElement("span"); level.className = "section-kicker"; level.textContent = adventure.level;
    const title = document.createElement("h3"); title.textContent = adventure.title;
    const copy = document.createElement("p"); copy.textContent = adventure.story;
    const button = document.createElement("button"); button.className = "primary-button"; button.textContent = done ? "✓ Story saved! Play again ↗" : "Start adventure ↗";
    button.addEventListener("click", () => openAdventure(adventure));
    card.append(icon, level, title, copy, button); $("adventure-grid").append(card);
  });
}
function openAdventure(adventure) {
  pendingAdventure = adventure;
  $("mission-brief").hidden = false;
  $("mission-title").textContent = adventure.title;
  $("mission-story").textContent = `${adventure.story} First, you’ll see the matching lesson; its knowledge check earns a separate lesson star.`;
  $("mission-brief").scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth", block: "center" });
}
function openAdventurePractice() {
  if (!pendingAdventure) return;
  const adventure = pendingAdventure;
  path = adventure.lesson.startsWith("a-") ? "advanced" : "beginner";
  lessonIndex = lessons[path].findIndex(l => l.id === adventure.lesson);
  save(); renderLesson(); setView("learn"); startPractice(adventure);
}
function showPassport() {
  $("passport-summary").textContent = `${stars()} stars collected · ${progress.completed.length} of 14 missions completed · ${progress.adventures.length} of 6 adventures restored. A virtual drill win shows practice—not a verified physical-cube solve.`;
  $("badge-list").replaceChildren();
  $("postcard-list").replaceChildren();
  Object.values(worlds).flat().forEach(world => {
    const status = worldProgress(world, progress.completed);
    const card = document.createElement("div"); card.className = `postcard${status.complete ? " earned" : ""}`;
    const icon = document.createElement("span"); icon.textContent = world.icon; icon.setAttribute("aria-hidden", "true");
    const title = document.createElement("strong"); title.textContent = world.name;
    const copy = document.createElement("p"); copy.textContent = status.complete ? `✓ Collected! ${world.postcard}` : `${status.count} / ${world.ids.length} missions explored. This postcard is waiting for your little wins.`;
    const movie = document.createElement("button"); movie.className = "text-button"; movie.textContent = status.complete ? "Replay this world’s cheer ▶" : "Meet the cartoon buddies ▶";
    movie.addEventListener("click", () => {
      $("passport-dialog").close();
      showMilestone({ world, title: status.complete ? `${world.name} explored!` : `Hello from ${world.name}!`, copy: status.complete ? world.postcard : "Every destination is open. A little practice brings its colors back, one mission at a time." });
    });
    card.append(icon, title, copy, movie); $("postcard-list").append(card);
  });
  [
    ["✿", "First little win", stars() >= 1],
    ["☀", "Three-star explorer", stars() >= 3],
    ["◒", "Beginner trail complete", lessons.beginner.every(l => progress.completed.includes(l.id))],
    ["ϟ", "Level-up trail complete", lessons.advanced.every(l => progress.completed.includes(l.id))],
    ["✧", "Adventure collector", progress.adventures.length === adventures.length],
    ["★", "All trails explored", progress.completed.length === 14]
  ].forEach(([icon, title, earned]) => {
    const badge = document.createElement("div"); badge.className = `badge${earned ? "" : " locked"}`;
    const symbol = document.createElement("span"); symbol.textContent = icon;
    badge.append(symbol, document.createTextNode(`${earned ? "✓ " : "Not yet · "}${title}`));
    $("badge-list").append(badge);
  });
  $("passport-dialog").showModal();
}
function renderInstruction() {
  const quick = quickSteps[currentLesson().id];
  document.body.classList.toggle("visual-mode", visualMode);
  $("quick-guide").setAttribute("aria-pressed", visualMode);
  $("full-guide").setAttribute("aria-pressed", !visualMode);
  $("step-screen").hidden = !visualMode;
  $("step-count").textContent = `STEP ${instructionIndex + 1} OF ${quick.length}`;
  $("step-copy").textContent = quick[instructionIndex][0];
  $("step-dots").replaceChildren(...quick.map((_, i) => {
    const dot = document.createElement("span"); dot.className = `step-dot${i < instructionIndex ? " done" : i === instructionIndex ? " now" : ""}`; return dot;
  }));
  $("previous-step").disabled = instructionIndex === 0;
  $("next-step").disabled = instructionIndex === quick.length - 1;
  $("show-step").textContent = quick[instructionIndex][1] ? "▶ Show me" : "👀 Show me";
  $("speech-status").textContent = "";
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}
function speakInstruction() {
  if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") {
    $("speech-status").textContent = "Read-aloud isn’t supported here. The step and demo still work."; return;
  }
  const voice = window.speechSynthesis.getVoices().find(v => v.localService && /^en(?:-|_|$)/i.test(v.lang));
  if (!voice) { $("speech-status").textContent = "No local English voice is ready. Try again in a moment, or read this short step. We don’t send your practice to a voice service."; return; }
  window.speechSynthesis.cancel();
  const speech = new SpeechSynthesisUtterance(quickSteps[currentLesson().id][instructionIndex][0]);
  speech.voice = voice; speech.rate = .85;
  speech.onerror = event => {
    if (event.error === "canceled" || event.error === "interrupted") return;
    console.warn("Instruction read-aloud failed:", event.error);
    $("speech-status").textContent = `Read-aloud couldn’t finish (${event.error}). The written step is still here.`;
  };
  $("speech-status").textContent = "Reading this step with a local browser voice. Audio isn’t included in recordings.";
  window.speechSynthesis.speak(speech);
}
function showMilestone(scene = milestone) {
  if (!scene) {
    const world = worlds[path].find(item => item.ids.includes(currentLesson().id));
    scene = { world, title: "Every little twist is an adventure!", copy: "Watch a move, try it slowly, and check your colors. You don’t need to rush to make progress." };
  }
  milestone = scene;
  $("milestone-title").textContent = scene.title; $("milestone-copy").textContent = scene.copy;
  $("milestone-dialog").showModal(); replayMilestone();
}
function replayMilestone() {
  milestoneTimers.forEach(clearTimeout); milestoneTimers = [];
  $("milestone-cartoon").innerHTML = cartoonMarkup(milestone.world);
  const cheers = [
    "Rodney: “You tried something brave. Wrong turns are part of exploring!”",
    "Luca: “Watch it, copy it, check it. You’re building a clever new skill!”",
    "Both: “One little win at a time. Take a breath—we’ll be here for your next adventure!”"
  ];
  $("milestone-message").textContent = cheers[0];
  cheers.slice(1).forEach((cheer, index) => milestoneTimers.push(setTimeout(() => { $("milestone-message").textContent = cheer; }, (index + 1) * 2000)));
}
function videoMime() {
  return typeof MediaRecorder === "undefined" ? null : ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"].find(type => MediaRecorder.isTypeSupported(type));
}
function showSavedVideo(blob, description, filename) {
  if (!blob.size) throw new Error("The browser produced an empty video");
  if (videoUrl) URL.revokeObjectURL(videoUrl);
  videoUrl = URL.createObjectURL(blob);
  $("recorded-video").src = videoUrl; $("recorded-video").hidden = false;
  $("download-video").href = videoUrl; $("download-video").download = filename; $("download-video").hidden = false;
  $("record-status").textContent = `Ready! ${description}. Play here or download. This preview lasts only until the page closes; a new recording replaces it.`;
}
function stopPracticeRecording() {
  if (practiceRecorder && practiceRecorder.state === "recording") practiceRecorder.stop();
}
function recordPractice() {
  const mime = videoMime();
  if (!mime || typeof $("cube-canvas").captureStream !== "function") {
    $("practice-record-status").textContent = "Practice recording isn’t supported here. Try a recent Chrome or Edge."; return;
  }
  if (recording || practiceRecording || busy) return;
  if (!practice) startPractice();
  let failed = false;
  const chunks = [], filename = `rodney-luca-practice-${currentLesson().id}.webm`;
  try {
    practiceStream = $("cube-canvas").captureStream(30);
    practiceRecorder = new MediaRecorder(practiceStream, { mimeType: mime });
    practiceRecorder.addEventListener("dataavailable", event => { if (event.data.size) chunks.push(event.data); });
    practiceRecorder.addEventListener("error", () => {
      failed = true; console.error("Practice recorder failed.");
      $("practice-record-status").textContent = "Your browser couldn’t record this practice. Try the built-in demo recording instead.";
      stopPracticeRecording();
    });
    practiceRecorder.addEventListener("stop", () => {
      clearTimeout(practiceRecordingTimer);
      practiceStream.getTracks().forEach(track => track.stop());
      practiceRecording = false; $("stop-practice-recording").hidden = true; $("record-practice").hidden = false;
      if (!failed) {
        try {
          showSavedVideo(new Blob(chunks, { type: mime }), "Your silent virtual-cube practice recording", filename);
          $("practice-record-status").textContent = "Saved! Open Demo studio to watch and download your practice video.";
          toast("Your practice movie is ready in Demo studio!", true);
        } catch (error) {
          console.error("Practice video couldn’t be saved:", error);
          $("practice-record-status").textContent = `Practice video couldn’t be saved: ${error.message}.`;
        }
      }
      updateControlState();
    }, { once: true });
    practiceRecorder.start();
    practiceRecording = true; $("record-practice").hidden = true; $("stop-practice-recording").hidden = false;
    $("practice-record-status").textContent = "Recording this virtual cube—not your camera or microphone. Stops on a win or after 60 seconds. Keep this tab visible.";
    renderer.caption = "Your practice adventure · Try a little twist"; renderer.draw();
    practiceRecordingTimer = setTimeout(stopPracticeRecording, 60000);
    updateControlState();
  } catch (error) {
    if (practiceStream) practiceStream.getTracks().forEach(track => track.stop());
    console.error("Practice recording couldn’t start:", error);
    $("practice-record-status").textContent = `Recording couldn’t start: ${error.message}.`;
  }
}
async function recordVideo(celebration = null) {
  if (recording || practiceRecording) return;
  const mime = videoMime();
  if (!mime || typeof $("cube-canvas").captureStream !== "function") {
    $("record-status").textContent = "Video recording isn’t supported in this browser. Try a recent Chrome or Edge, or use the interactive demo.";
    return;
  }
  const selectedLesson = currentLesson();
  const exportCanvas = document.createElement("canvas"); exportCanvas.width = 900; exportCanvas.height = 720;
  const exportCube = new Cube(); exportCube.reset(selectedLesson.top !== "yellow"); exportCube.apply(inverse(moves(selectedLesson.alg)));
  const exportRenderer = new Renderer(exportCanvas, exportCube);
  const exportMoves = celebration ? [] : moves(selectedLesson.alg);
  let stream, recorder, raf, timeout, cartoonUrl;
  let cartoon = null;
  recording = true; $("record-video").disabled = true; $("record-status").textContent = `Creating ${celebration ? "your cartoon celebration" : selectedLesson.title} video… about ${celebration ? 7 : exportMoves.length * 1.2 + 3} seconds. Keep this tab open.`;
  stopDemo(); updateControlState();
  try {
    if (celebration) {
      cartoonUrl = URL.createObjectURL(new Blob([cartoonMarkup(celebration.world)], { type: "image/svg+xml" }));
      cartoon = new Image();
      await new Promise((resolve, reject) => {
        cartoon.onload = resolve; cartoon.onerror = () => reject(new Error("The cartoon image couldn’t load")); cartoon.src = cartoonUrl;
      });
    }
    exportRenderer.caption = `${selectedLesson.title} · Prepared practice case`; exportRenderer.draw();
    stream = exportCanvas.captureStream(30);
    const chunks = [];
    recorder = new MediaRecorder(stream, { mimeType: mime });
    const finished = new Promise((resolve, reject) => {
      recorder.addEventListener("dataavailable", event => { if (event.data.size) chunks.push(event.data); });
      recorder.addEventListener("stop", resolve, { once: true });
      recorder.addEventListener("error", () => reject(new Error("Browser video recorder failed")), { once: true });
      timeout = setTimeout(() => reject(new Error("Recording timed out. Keep the tab visible and try again.")), 60000);
    });
    // Attach a rejection handler immediately while the frame loop is running.
    finished.catch(() => {});
    recorder.start();
    const timeline = celebration ? [{ move: null, duration: 7000 }] : [{ move: null, duration: 1200 }, ...exportMoves.map(move => ({ move, duration: 1200 })), { move: null, duration: 1800 }];
    let segment = 0, start = performance.now();
    await new Promise((resolve, reject) => {
      const draw = now => {
        if (recorder.state !== "recording") { reject(new Error("Recording stopped unexpectedly.")); return; }
        const part = timeline[segment], elapsed = now - start;
        if (part.move) {
          const parsed = CubeEngine.parse(part.move), t = Math.min(elapsed / 650, 1);
          exportRenderer.animation = { axis: parsed.axis, layer: parsed.layer, angle: parsed.angle * t * t * (3 - 2 * t) };
          exportRenderer.caption = `${selectedLesson.title} · ${segment}/${exportMoves.length}: ${displayMove(part.move)}`;
        }
        if (celebration) {
          const ctx = exportCanvas.getContext("2d");
          ctx.fillStyle = "#eef7ff"; ctx.fillRect(0, 0, 900, 720);
          ctx.drawImage(cartoon, 80, 70 + (reducedMotion.matches ? 0 : Math.sin(elapsed / 350) * 5), 740, 480);
          ctx.fillStyle = "#276751"; ctx.textAlign = "center"; ctx.font = "600 27px sans-serif";
          ctx.fillText(celebration.title, 450, 600, 820);
          ctx.font = "21px sans-serif";
          ctx.fillText(elapsed < 2300 ? "Rodney: Every try is a brave little adventure!" : elapsed < 4600 ? "Luca: Watch. Copy. Check. You are learning!" : "One little win at a time. You have got this!", 450, 645, 820);
          ctx.font = "15px sans-serif"; ctx.fillText("Rodney & Luca Cube World", 450, 690);
        } else exportRenderer.draw();
        if (elapsed >= part.duration) {
          if (part.move) { exportRenderer.animation = null; exportCube.turn(part.move); }
          segment++; start = now;
          if (segment === timeline.length) { recorder.stop(); resolve(); return; }
          if (segment === timeline.length - 1) exportRenderer.caption = "Rodney & Luca Cube World · Your turn to practise!";
        }
        raf = requestAnimationFrame(draw);
      };
      raf = requestAnimationFrame(draw);
      finished.catch(reject);
    });
    await finished;
    const blob = new Blob(chunks, { type: mime });
    showSavedVideo(blob, celebration ? `${celebration.title}: silent cartoon encouragement video` : `${selectedLesson.title}: silent video with move captions`, `rodney-luca-${celebration ? "celebration" : selectedLesson.id}.webm`);
  } catch (error) {
    console.error("Rodney & Luca Cube World demo video export failed:", error);
    $("record-status").textContent = `Video couldn’t be created: ${error.message}. The interactive demo is still available.`;
  } finally {
    cancelAnimationFrame(raf); clearTimeout(timeout);
    if (recorder && recorder.state !== "inactive") recorder.stop();
    if (stream) stream.getTracks().forEach(track => track.stop());
    if (cartoonUrl) URL.revokeObjectURL(cartoonUrl);
    recording = false; $("record-video").disabled = false; updateControlState();
  }
}

const tips = { t: 0, total: 0, playing: false, last: 0, raf: 0, chapter: -1, cube: new Cube(), renderer: null, recorder: null };
function buildTips() {
  let time = 0;
  tipChapters.forEach(chapter => {
    chapter.list = moves(chapter.moves); chapter.speed = chapter.speed || 800; chapter.intro = 1400;
    chapter.start = time; chapter.length = chapter.intro + chapter.list.length * chapter.speed + (chapter.hold || 1300);
    time += chapter.length;
  });
  tips.total = time;
  tips.renderer = new Renderer($("tips-canvas"), tips.cube);
  tips.renderer.zoom = .62;
  $("tips-progress").max = String(time);
  $("tips-chapters").replaceChildren(...tipChapters.map((chapter, index) => {
    const button = document.createElement("button"); button.className = "tips-chip";
    button.textContent = `${index + 1}. ${chapter.title}`;
    button.addEventListener("click", () => { tips.t = chapter.start; drawTips(); if (!tips.playing) playTips(); });
    return button;
  }));
}
function drawTips() {
  const index = Math.max(0, tipChapters.findIndex(c => tips.t < c.start + c.length));
  const chapter = tipChapters[index], local = tips.t - chapter.start, r = tips.renderer;
  tips.cube.reset(true); r.animation = null; r.net = chapter.view === "net";
  if (!r.net) { r.yaw = -.58 + (chapter.spin ? Math.sin(local / 650) * .75 : 0); r.pitch = .48; }
  let label = "";
  const moveTime = local - chapter.intro;
  if (moveTime > 0) {
    const done = Math.min(chapter.list.length, Math.floor(moveTime / chapter.speed));
    tips.cube.apply(chapter.list.slice(0, done));
    if (done < chapter.list.length) {
      const move = chapter.list[done], parsed = CubeEngine.parse(move), f = Math.min(1, (moveTime - done * chapter.speed) / (chapter.speed * .7));
      if (!r.net) r.animation = { axis: parsed.axis, layer: parsed.layer, angle: parsed.angle * f * f * (3 - 2 * f) };
      else if (f >= 1) tips.cube.turn(move);
      label = displayMove(move);
    }
  }
  r.caption = chapter.caption; r.draw();
  const ctx = $("tips-canvas").getContext("2d"), badge = `💡 ${index + 1}. ${chapter.title}`;
  ctx.font = "700 26px sans-serif"; ctx.textAlign = "left";
  const badgeWidth = typeof ctx.measureText === "function" ? ctx.measureText(badge).width + 30 : 70 + chapter.title.length * 15;
  ctx.fillStyle = "#6c4cf5"; ctx.fillRect(24, 22, badgeWidth, 52);
  ctx.fillStyle = "#ffffff"; ctx.fillText(badge, 39, 57);
  if (local < chapter.intro) { ctx.fillStyle = "#ff5d73"; ctx.textAlign = "right"; ctx.font = "800 40px sans-serif"; ctx.fillText(`Tip ${index + 1} ✨`, 936, 64); }
  if (label) { ctx.fillStyle = "#ffc83d"; ctx.fillRect(810, 22, 126, 76); ctx.fillStyle = "#2b2d5c"; ctx.textAlign = "center"; ctx.font = "800 46px sans-serif"; ctx.fillText(label, 873, 76); }
  $("tips-progress").value = String(Math.round(tips.t));
  if (index !== tips.chapter) {
    tips.chapter = index;
    $("tips-caption").textContent = `💡 ${chapter.caption}`;
    $("tips-chapter").textContent = `Tip ${index + 1} of ${tipChapters.length}`;
    [...$("tips-chapters").children].forEach((chip, i) => chip.setAttribute("aria-current", String(i === index)));
  }
}
function tipsTick(now) {
  if (!tips.playing) return;
  tips.t += Math.min(now - tips.last, 100); tips.last = now;
  if (tips.t >= tips.total) {
    tips.t = tips.total - 1; drawTips(); pauseTips();
    $("tips-chapter").textContent = "The end! 🎉 Press Play to watch again.";
    if (tips.recorder && tips.recorder.state === "recording") tips.recorder.stop();
    return;
  }
  drawTips(); tips.raf = requestAnimationFrame(tipsTick);
}
function playTips() {
  if (tips.t >= tips.total - 1) tips.t = 0;
  tips.playing = true; tips.last = performance.now();
  $("tips-play").textContent = "⏸ Pause"; $("tips-big-play").hidden = true;
  tips.raf = requestAnimationFrame(tipsTick);
}
function pauseTips() {
  tips.playing = false; cancelAnimationFrame(tips.raf);
  $("tips-play").textContent = "▶ Play"; $("tips-big-play").hidden = false;
}
function recordTips() {
  const mime = videoMime();
  if (!mime || typeof $("tips-canvas").captureStream !== "function") { $("tips-record-status").textContent = "Saving videos needs a recent Chrome or Edge. You can still watch here!"; return; }
  if (recording || practiceRecording) { toast("Finish your current recording first."); return; }
  const chunks = [], stream = $("tips-canvas").captureStream(30);
  let failed = false;
  try {
    tips.recorder = new MediaRecorder(stream, { mimeType: mime });
  } catch (error) {
    stream.getTracks().forEach(track => track.stop());
    console.error("Tips recording couldn’t start:", error);
    $("tips-record-status").textContent = `Recording couldn’t start: ${error.message}.`; return;
  }
  tips.recorder.addEventListener("dataavailable", event => { if (event.data.size) chunks.push(event.data); });
  tips.recorder.addEventListener("error", () => { failed = true; console.error("Tips recorder failed."); tips.recorder.stop(); });
  tips.recorder.addEventListener("stop", () => {
    stream.getTracks().forEach(track => track.stop());
    recording = false; tips.recorder = null; $("tips-record").disabled = false; updateControlState();
    if (failed) { $("tips-record-status").textContent = "Saving stopped (the tab was hidden or the recorder failed). Try again with this tab open."; return; }
    try {
      showSavedVideo(new Blob(chunks, { type: mime }), "Tips & tricks video", "rodney-luca-tips-and-tricks.webm");
      $("tips-record-status").textContent = "Saved! Scroll down to play or download it. ⬇";
    } catch (error) {
      console.error("Tips video couldn’t be saved:", error);
      $("tips-record-status").textContent = `The video couldn’t be saved: ${error.message}.`;
    }
  }, { once: true });
  recording = true; $("tips-record").disabled = true; updateControlState();
  $("tips-record-status").textContent = `Recording the whole video (about ${Math.round(tips.total / 1000)} seconds). Keep this tab open!`;
  tips.recorder.start(); tips.t = 0; drawTips(); playTips();
  tips.abortRecording = () => { failed = true; if (tips.recorder && tips.recorder.state === "recording") tips.recorder.stop(); };
}

document.querySelectorAll("[data-view]").forEach(button => button.addEventListener("click", () => setView(button.dataset.view)));
$("beginner-path").addEventListener("click", () => setPath("beginner"));
$("advanced-path").addEventListener("click", () => setPath("advanced"));
document.querySelectorAll("[data-buddy]").forEach(button => button.addEventListener("click", () => {
  progress.buddy = button.dataset.buddy; save(); renderJourney();
  toast(progress.buddy === "Luca" ? "Luca’s ready! Let’s spot patterns and invent a clever route." : "Rodney’s ready! Let’s explore one brave little twist at a time.");
}));
function resumeJourney() {
  if (recording || practiceRecording) { toast("Stop and save your recording before changing missions."); return; }
  const next = nextMissionIndex(lessons[path], progress.completed);
  if (next < 0) { setView("play"); return; }
  lessonIndex = next; renderLesson(); setView("learn", false);
  $("journey-story").scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth", block: "start" });
}
function watchMissionDemo() {
  if (recording || practiceRecording) { toast("Finish your current recording first."); return; }
  setView("learn", false); resetDemo(); playDemo();
  $("cube-canvas").scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth", block: "center" });
}
$("resume-journey").addEventListener("click", resumeJourney);
$("hero-start").addEventListener("click", resumeJourney);
$("hero-watch").addEventListener("click", () => {
  setView("videos", false); tips.t = 0; drawTips(); playTips();
  $("tips-canvas").scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth", block: "center" });
});
$("mystery-quest").addEventListener("click", () => {
  const choices = mysteryCandidates(path, progress.adventures);
  openAdventure(choices[Math.floor(Math.random() * choices.length)]);
});
$("victory-passport").addEventListener("click", showPassport);
$("victory-movie").addEventListener("click", () => showMilestone(victoryScene));
$("studio-milestone").addEventListener("click", () => showMilestone(null));
$("close-milestone").addEventListener("click", () => $("milestone-dialog").close());
$("replay-milestone").addEventListener("click", replayMilestone);
$("milestone-dialog").addEventListener("close", () => { milestoneTimers.forEach(clearTimeout); milestoneTimers = []; });
$("export-milestone").addEventListener("click", () => {
  if (recording || practiceRecording) { toast("Finish your current recording first."); return; }
  const scene = milestone; $("milestone-dialog").close(); setView("videos"); recordVideo(scene);
});
$("mission-video").addEventListener("click", watchMissionDemo);
$("quick-guide").addEventListener("click", () => { visualMode = true; renderInstruction(); });
$("full-guide").addEventListener("click", () => { visualMode = false; renderInstruction(); });
$("previous-step").addEventListener("click", () => { if (instructionIndex > 0) { instructionIndex--; renderInstruction(); showStep(); } });
$("next-step").addEventListener("click", () => { if (instructionIndex < quickSteps[currentLesson().id].length - 1) { instructionIndex++; renderInstruction(); showStep(); } });
$("show-step").addEventListener("click", () => showStep());
$("tips-play").addEventListener("click", () => tips.playing ? pauseTips() : playTips());
$("tips-big-play").addEventListener("click", playTips);
$("tips-progress").addEventListener("input", () => { tips.t = Number($("tips-progress").value); drawTips(); });
$("tips-record").addEventListener("click", recordTips);
$("speak-step").addEventListener("click", speakInstruction);
$("record-practice").addEventListener("click", recordPractice);
$("stop-practice-recording").addEventListener("click", stopPracticeRecording);
$("notation-toggle").addEventListener("click", () => {
  const expanded = $("notation-help").hidden; $("notation-help").hidden = !expanded; $("notation-toggle").setAttribute("aria-expanded", expanded);
});
$("demo-play").addEventListener("click", playDemo);
$("demo-step").addEventListener("click", () => demoStep());
$("demo-reset").addEventListener("click", resetDemo);
$("start-practice").addEventListener("click", () => startPractice());
$("view-front").addEventListener("click", () => { renderer.view(); $("view-net").setAttribute("aria-pressed", "false"); });
$("view-back").addEventListener("click", () => { renderer.view(Math.PI - .58, .48); $("view-net").setAttribute("aria-pressed", "false"); });
$("view-bottom").addEventListener("click", () => { renderer.view(-.58, -.65); $("view-net").setAttribute("aria-pressed", "false"); });
$("view-net").addEventListener("click", () => { renderer.net = !renderer.net; $("view-net").setAttribute("aria-pressed", renderer.net); renderer.draw(); });
["R", "U", "F", "L", "D", "B"].forEach(face => ["", "'", "2"].forEach(suffix => {
  const button = document.createElement("button"), move = face + suffix;
  button.textContent = displayMove(move); button.setAttribute("aria-label", moveDescription(move));
  button.addEventListener("click", () => turnPractice(move)); $("move-buttons").append(button);
}));
$("undo-move").addEventListener("click", () => {
  if (busy || !history.length) return;
  practice = true;
  const last = history.pop(); turnPractice(inverse([last])[0], true);
});
$("hint-move").addEventListener("click", hint);
$("reset-practice").addEventListener("click", () => startPractice(activeAdventure, freePlay));
$("next-lesson").addEventListener("click", () => {
  if (recording) return;
  if (lessonIndex === lessons[path].length - 1) { setView("play"); return; }
  lessonIndex++; renderLesson();
  $("lesson-title").scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth", block: "start" });
});
$("mission-open").addEventListener("click", openAdventurePractice);
$("free-play").addEventListener("click", () => { setView("learn"); startPractice(null, true); });
$("studio-watch").addEventListener("click", () => { setView("learn"); resetDemo(); playDemo(); });
$("record-video").addEventListener("click", () => recordVideo());
$("passport-button").addEventListener("click", showPassport);
$("close-passport").addEventListener("click", () => $("passport-dialog").close());
$("passport-continue").addEventListener("click", () => $("passport-dialog").close());
$("reset-progress").addEventListener("click", () => { if (!recording && !practiceRecording) $("reset-dialog").showModal(); else toast("Finish your recording before resetting progress."); });
$("cancel-reset").addEventListener("click", () => $("reset-dialog").close());
$("confirm-reset").addEventListener("click", () => {
  progress = { completed: [], quizzes: [], drills: [], adventures: [], path: "beginner", buddy: "Rodney" };
  path = "beginner"; lessonIndex = 0; winsThisVisit = 0;
  watched.clear(); clearTimeout(confettiTimer); $("confetti").replaceChildren();
  save(); renderLesson(); renderAdventures(); $("reset-dialog").close(); setView("learn", false); toast("A fresh passport. Your adventure starts again!");
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) return;
  if (playing) { stopDemo(); $("demo-status").textContent = "Paused while you were away. Press Play to continue."; }
  if (practiceRecording) stopPracticeRecording();
  if (tips.recorder && tips.abortRecording) tips.abortRecording();
  if (tips.playing) pauseTips();
  if (window.speechSynthesis) window.speechSynthesis.cancel();
});
window.addEventListener("pagehide", () => {
  if (videoUrl) URL.revokeObjectURL(videoUrl);
  if (practiceStream) practiceStream.getTracks().forEach(track => track.stop());
  clearTimeout(practiceRecordingTimer);
});
$("hero-cartoon").innerHTML = cartoonMarkup(worlds.beginner[0]);
buildTips(); drawTips();
renderAdventures(); renderLesson();
if (storageWarning) toast(storageWarning);
