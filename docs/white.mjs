export const white = [
  {
    id: 'italian', name: 'Italian Game', side: 'w', style: 'Active',
    idea: 'Take control of the center, bring out your knight and bishop, and get your king to safety.',
    line: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O',
    notes: [
      'Your pawn takes space in the center and opens a path for the bishop on f1.',
      'Black takes an equal share of the center and frees a bishop too.',
      'Your knight jumps into play and attacks Black’s pawn on e5.',
      'Black’s knight protects that pawn, so taking it now would cost you a knight.',
      'Your bishop points at f7, a pawn guarded only by the black king.',
      'Black’s bishop points back at f2, the matching pawn beside your king.',
      'Your pawn protects e4 and makes room for your other bishop to come out.',
      'Black’s knight attacks e4, but your pawn on d3 already protects it.',
      'Castling moves your king behind three pawns and brings your rook closer to the center.'
    ],
    plan: 'Try c3 to support a later push to d4. That push would attack both the bishop on c5 and the pawn on e5.',
    fork: 5, alt: 'Nf6 d3',
    why: 'Black’s knight attacks e4 right away, so use your d-pawn to guard it before castling.',
    fit: 'With e5 defended, your bishop can aim at f7 and clear the way for castling.'
  },
  {
    id: 'spanish', name: 'Ruy López', side: 'w', style: 'Active',
    idea: 'Aim your bishop at the knight that guards Black’s central pawn.',
    line: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O',
    notes: [
      'Your pawn claims the center and opens a diagonal for your bishop.',
      'Black blocks your pawn’s path and takes space in the center.',
      'Your knight attacks the pawn on e5.',
      'Black’s knight arrives to defend the pawn.',
      'Your bishop attacks the knight, putting pressure on the defender of e5.',
      'Black attacks your bishop with a pawn, asking you to trade or retreat.',
      'Your bishop steps out of danger and still points at the knight on c6.',
      'Black’s other knight attacks your pawn on e4.',
      'Your king gets out of the center, leaving your rook ready to move to e1.'
    ],
    plan: 'If Black leaves your e4 pawn alone, try putting your rook on e1 to defend it. If the knight takes on e4, you can strike back with d4.',
    fork: 5, alt: 'Nf6 d3',
    why: 'When Black attacks e4 first, your d-pawn can defend it while your bishop stays on b5.',
    fit: 'The knight on c6 guards e5, so an attack on that knight puts pressure on Black’s center.'
  },
  {
    id: 'scotch', name: 'Scotch Game', side: 'w', style: 'Active',
    idea: 'Trade a pair of pawns early to give your pieces room in the center.',
    line: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3',
    notes: [
      'Your pawn controls d5 and gives your bishop a way out.',
      'Black’s pawn controls d4, the square beside your pawn.',
      'Your knight attacks e5 and helps you fight for d4.',
      'Black’s knight guards e5 and also eyes d4.',
      'Your pawn challenges e5 a second time and opens a path for your other bishop.',
      'Black trades away the pawn on e5 to remove your new central pawn.',
      'Your knight wins the pawn back and lands in the middle of the board.',
      'Black’s bishop joins the knight on c6 in attacking your knight on d4.',
      'Your bishop joins your queen in defending the knight, matching Black’s two attackers.'
    ],
    plan: 'If Black adds a third attacker with the queen on f6, try c3 to guard d4 again. Bring out your bishop on f1 so you can castle.',
    fork: 7, alt: 'Nf6 Nc3',
    why: 'Black attacks e4 instead, so bring out your second knight to protect that pawn.',
    fit: 'With your knight already covering d4, a pawn push there challenges e5 a second time.'
  },
  {
    id: 'four', name: 'Four Knights Game', side: 'w', style: 'Solid',
    idea: 'Bring out both knights so one attacks a central pawn and the other guards yours.',
    line: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O',
    notes: [
      'Your pawn stakes a claim in the center and opens a route for your bishop.',
      'Black takes the square in front of your pawn.',
      'Your knight attacks Black’s pawn on e5.',
      'Black’s knight protects e5 and helps control d4.',
      'Your second knight defends e4 before Black can attack it.',
      'All four knights are out, and each side now attacks and defends a central pawn.',
      'Your bishop targets the knight that guards e5.',
      'Black copies the idea by attacking the knight that guards e4.',
      'Your king moves away from the central pawns and your rook comes into play.'
    ],
    plan: 'Try d3 to give e4 a second defender. The pawn will still be safe if Black trades the bishop for your knight on c3.',
    fork: 7, alt: 'Bc5 O-O',
    why: 'Black’s bishop points at f2, and castling gives that pawn a second defender in your rook.',
    fit: 'Your knight guards e4, and Black’s 3...Nf6 completes the Four Knights setup.'
  },
  {
    id: 'vienna', name: 'Vienna Game', side: 'w', style: 'Flexible',
    idea: 'Defend your first pawn with a knight, then choose where to put your bishop.',
    line: 'e4 e5 Nc3 Nf6 Bc4 Nc6 d3',
    notes: [
      'Your pawn takes a central square and lets your bishop out.',
      'Black meets your pawn head on and controls d4.',
      'Your knight supports e4 and watches d5.',
      'Black attacks e4, where your knight is ready to take back.',
      'Your bishop eyes the pawn on f7, which only Black’s king defends.',
      'Black’s second knight protects e5 and covers d4.',
      'Your pawn adds a second guard to e4 and opens the way for your bishop on c1.'
    ],
    plan: 'Look for a safe way to bring your other knight to f3. Once it moves, you can castle on that side.',
    fork: 3, alt: 'Nc6 Bc4',
    why: 'Black protects e5 first, giving your bishop time to aim at f7 and cover d5.',
    fit: 'Against Black’s pawn on e5, your knight protects e4 and keeps watch over d5.'
  },
  {
    id: 'bishops', name: 'Bishop’s Opening', side: 'w', style: 'Active',
    idea: 'Send your bishop out early to put pressure on the pawn beside Black’s king.',
    line: 'e4 e5 Bc4 Nf6 d3 c6 Nf3',
    notes: [
      'You take space in the center and clear a route for your bishop on f1.',
      'Black’s pawn stops yours from advancing and controls d4.',
      'Your bishop controls d5 and points at f7 before either knight has moved.',
      'Black attacks your undefended pawn on e4.',
      'Your pawn protects e4 and lets your second bishop out.',
      'Black prepares a pawn push to d5 that would attack both your bishop and your e4 pawn.',
      'Your knight attacks e5 and clears the last square between your king and rook.'
    ],
    plan: 'Castle if you have time. If Black pushes to d5 first, check whether your e4 pawn can capture there to save your bishop.',
    fork: 3, alt: 'Bc5 Nf3',
    why: 'Black’s bishop mirrors yours, so your knight can attack the unguarded pawn on e5.',
    fit: 'The open path from f1 lets your bishop target f7 while you keep both knights at home.'
  },
  {
    id: 'london', name: 'London System', side: 'w', style: 'Solid',
    idea: 'Get your bishop out first, then build a triangle of pawns behind it.',
    line: 'd4 d5 Bf4 Nf6 e3 e6 Nf3 c5 c3',
    notes: [
      'Your pawn takes space and opens the diagonal for your bishop on c1.',
      'Black holds the square in front of your pawn and controls e4.',
      'Your bishop slips out before your next pawn move closes its path.',
      'Black’s knight reinforces d5 and helps cover e4.',
      'Your pawn guards d4, and the bishop on f4 is already outside the pawn chain.',
      'Black supports d5 and gives the bishop on f8 room to move.',
      'Your knight adds another guard to d4 and watches e5.',
      'Black’s pawn attacks d4, the point of your future triangle.',
      'The triangle is complete, with pawns on c3 and e3 both protecting d4.'
    ],
    plan: 'Bring your bishop from f1 to d3 if it’s safe, then castle. Watch for Black’s queen on b6 attacking your b2 pawn.',
    fork: 3, alt: 'c5 e3',
    why: 'Black challenges d4 early, so shore it up with your e-pawn while your bishop stays active.',
    fit: 'With the d-pawns facing each other, your bishop can get out before e3 shuts its path.'
  },
  {
    id: 'queens', name: 'Queen’s Gambit', side: 'w', style: 'Active',
    idea: 'Offer a side pawn to draw Black’s central pawn away from the middle.',
    line: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3',
    notes: [
      'Your pawn takes a central square and controls e5.',
      'Black faces your pawn and keeps a close watch on e4.',
      'You offer your c-pawn to pull Black’s pawn away from d5.',
      'Black declines the offer and protects d5 with another pawn.',
      'Your knight attacks d5 and helps control e4.',
      'Black’s knight adds another defender to d5.',
      'If Black’s knight moves now, your bishop will have a clear path to the queen.',
      'Black’s bishop shields the queen so the knight can move more freely.',
      'Your pawn protects d4 and opens a path for the bishop on f1.'
    ],
    plan: 'Bring your knight to f3 and your bishop to d3 to prepare to castle. If Black captures on c4, look for a chance to take back with the bishop.',
    fork: 3, alt: 'dxc4 e3',
    why: 'Black accepts the pawn, so open the diagonal that lets your f1 bishop take it back on c4.',
    fit: 'The pawn on d5 controls e4, so offer your c-pawn to draw it away.'
  },
  {
    id: 'colle', name: 'Colle System', side: 'w', style: 'Solid',
    idea: 'Build a sturdy center and get your pieces ready for a well-supported pawn push.',
    line: 'd4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 O-O',
    notes: [
      'Your pawn takes space in the center and controls e5.',
      'Black’s pawn blocks yours and covers e4.',
      'Your knight helps defend d4 and moves out of the way for castling.',
      'Black guards d5 and makes it harder for you to push to e4.',
      'Your pawn supports d4 and clears the diagonal for the bishop on f1.',
      'Black supports d5 and clears a path for the bishop on f8.',
      'Your bishop covers e4 and points toward the pawn on h7.',
      'Black’s pawn attacks the center you’ve built on d4.',
      'Your pawn helps defend d4, forming a triangle with the pawns on d4 and e3.',
      'Black’s knight adds another attack on d4.',
      'Your king moves to safety before you open up the center.'
    ],
    plan: 'Bring your b1 knight to d2 so it can support e4. When it’s safe, push your e-pawn there to challenge d5.',
    fork: 5, alt: 'c5 c3',
    why: 'When Black attacks d4 sooner, your c-pawn can reinforce it before your bishop comes out.',
    fit: 'Black’s pawn and knight cover e4, so prepare that push slowly while supporting d4.'
  },
  {
    id: 'catalan', name: 'Catalan Opening', side: 'w', style: 'Flexible',
    idea: 'Pair two advanced pawns with a bishop that can reach across the board.',
    line: 'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O',
    notes: [
      'Your pawn controls e5 and opens a path for the bishop on c1.',
      'Black’s knight controls e4 without moving a central pawn.',
      'Your c-pawn puts pressure on d5 before Black can occupy it.',
      'Black prepares to support a pawn on d5.',
      'You make room for your bishop on g2, where it will also watch d5.',
      'Black claims d5, the very square your c-pawn attacks.',
      'Your bishop now joins the c-pawn in attacking d5.',
      'Black clears the way to castle.',
      'Your knight guards d4 but temporarily blocks your bishop’s view of d5.',
      'Black moves the king away from the fight in the center.',
      'Your king settles behind the bishop, and your rook moves toward the center.'
    ],
    plan: 'Consider moving your queen to c2 to protect c4. When your knight leaves f3, look along the bishop’s diagonal again.',
    fork: 7, alt: 'dxc4 Nf3',
    why: 'Black takes on c4, and bringing out your knight lets you castle before trying to win it back.',
    fit: 'Black’s e6 pawn supports a future d5 push, so prepare a bishop that can challenge d5.'
  },
  {
    id: 'english', name: 'English Opening', side: 'w', style: 'Flexible',
    idea: 'Control the center from the side and wait to see where Black puts the pawns.',
    line: 'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2',
    notes: [
      'Your c-pawn controls d5 while both central pawns stay at home.',
      'Black takes space and makes it harder for you to push to d4.',
      'Your knight joins the pawn in controlling d5.',
      'Black’s knight gets ready to support a pawn push to d5.',
      'Your pawn makes room for a bishop that will also target d5.',
      'Black challenges your c-pawn and takes a second central square.',
      'You trade a side pawn for one of Black’s central pawns.',
      'Black’s knight wins the pawn back and attacks your knight on c3.',
      'Your bishop joins your knight in attacking d5, where Black’s knight now sits.'
    ],
    plan: 'Watch what Black does with the knight on d5. If it retreats, try bringing your other knight to f3 so you can castle.',
    fork: 1, alt: 'c5 Nc3',
    why: 'When Black mirrors your pawn, your knight adds control of d5 before either side takes the center.',
    fit: 'From the starting position, your c-pawn can control d5 without committing either central pawn.'
  },
  {
    id: 'reti', name: 'Réti Opening', side: 'w', style: 'Flexible',
    idea: 'Start with a knight and challenge Black’s center from the side.',
    line: 'Nf3 d5 c4 e6 g3 Nf6 Bg2 Be7 O-O',
    notes: [
      'Your knight covers d4 and e5 while both center pawns stay at home.',
      'Black takes a central square that your knight doesn’t cover.',
      'Your c-pawn challenges Black’s pawn on d5 from the side.',
      'Black supports d5 and opens a path for the bishop on f8.',
      'Your pawn makes a home for the bishop on g2.',
      'Black’s knight guards d5 and moves out of the way for castling.',
      'Your bishop will see along the long diagonal once your knight moves from f3.',
      'Black moves the last piece between the king and rook out of the way.',
      'Your king is tucked away, and both your central pawns can still move one or two squares.'
    ],
    plan: 'Try b3 to guard your c-pawn and make room for your other bishop on b2. From there it can help your knight control e5.',
    fork: 3, alt: 'd4 b4',
    why: 'When Black pushes past your c-pawn, take space on the left and make room for your bishop on b2.',
    fit: 'Your knight covers e5, and your c-pawn can challenge Black’s pawn on d5 from the side.'
  }
]
