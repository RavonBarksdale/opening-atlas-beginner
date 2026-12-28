export const black = [
  {
    id: 'sicilian', name: 'Sicilian Defense', side: 'b', style: 'Active',
    idea: 'Use a side pawn to challenge the center, then aim your bishop across the board.',
    line: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6',
    notes: [
      'White takes space in the center and opens a path for the bishop on f1.',
      'Your pawn now guards d4, where White would like to put a second pawn.',
      'White brings out a knight to help a pawn move to d4.',
      'You guard e5 so a white pawn there would be easier to challenge.',
      'White offers to trade pawns and open up the center.',
      'You trade your side pawn for one of White’s two center pawns.',
      'White takes back and puts a knight in the middle.',
      'Your knight attacks the undefended pawn on e4.',
      'White’s second knight protects the pawn.',
      'You make room for your bishop on g7, where it will look toward the center.'
    ],
    plan: 'Bring your bishop to g7 and castle. When your knight leaves f6, look along the bishop’s diagonal toward d4.',
    fork: 2, alt: 'c3 d5',
    why: 'White wants two pawns in the center, so you attack e4 before the second one arrives.',
    fit: 'After e4, your c-pawn can challenge White’s next central push to d4.'
  },
  {
    id: 'french', name: 'French Defense', side: 'b', style: 'Solid',
    idea: 'Build a firm center, then attack the pawn holding White’s center together.',
    line: 'e4 e6 d4 d5 e5 c5 c3 Nc6',
    notes: [
      'White takes space and keeps the option of pushing this pawn farther.',
      'Your pawn gets ready to support a second pawn on d5.',
      'White now has two pawns side by side in the center.',
      'You attack e4 with a pawn that has backup.',
      'White pushes past your pawn, taking space and keeping your knight off f6.',
      'The pawn on d4 protects e5, so you attack that support.',
      'White adds a pawn to protect d4.',
      'Your knight joins the attack on d4 and also puts pressure on e5.'
    ],
    plan: 'Try moving your queen to b6 to target b2. If your c-pawn takes on d4 and White takes back, your queen will also attack d4.',
    fork: 4, alt: 'exd5 exd5',
    why: 'Taking back with your e-pawn restores your hold on d5 and frees the bishop on c8.',
    fit: 'Your e-pawn backs up a push to d5 that will attack White’s e4 pawn.'
  },
  {
    id: 'caro', name: 'Caro-Kann Defense', side: 'b', style: 'Solid',
    idea: 'Support your center while keeping a way out for your bishop.',
    line: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6',
    notes: [
      'White takes space and opens a diagonal for the bishop on f1.',
      'Your c-pawn prepares to support a pawn on d5.',
      'White builds a pair of center pawns.',
      'You attack e4, ready to take back on d5 with your c-pawn.',
      'White moves past your pawn and takes away f6 from your knight.',
      'Your bishop gets out before your e-pawn closes its path.',
      'White’s knight helps defend both center pawns.',
      'You add support to d5 and open a path for your other bishop.'
    ],
    plan: 'Try bringing the knight from b8 to d7. Look for a chance to push your c-pawn to c5 to attack d4.',
    fork: 4, alt: 'exd5 cxd5',
    why: 'Your c-pawn takes back on d5, leaving the diagonal open for your bishop on c8.',
    fit: 'Your c-pawn supports a push to d5 that will attack e4 and open a path for your c8 bishop.'
  },
  {
    id: 'scandi', name: 'Scandinavian Defense', side: 'b', style: 'Active',
    idea: 'Challenge White’s first pawn right away and learn where to move your queen if attacked.',
    line: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6',
    notes: [
      'White puts a pawn in the center, where you can attack it right away.',
      'You offer to trade your d-pawn for White’s e-pawn.',
      'White takes the offer and moves onto a square your queen can reach.',
      'You take back the pawn, but White can now chase your queen.',
      'White brings out a knight and attacks your queen in the same move.',
      'Your queen steps out of danger and looks down the diagonal toward White’s king.',
      'White grabs space, but moving this pawn leaves the c3 knight shielding the king.',
      'Your knight helps control the center, especially e4 and d5.'
    ],
    plan: 'Consider moving your c-pawn to c6. That gives your queen a path back to d8 if White chases it again.',
    fork: 6, alt: 'Nf3 Nf6',
    why: 'With White’s d-pawn still at home, your knight can guard d5 and e4 before that pawn advances.',
    fit: 'White’s pawn on e4 is undefended, so d5 offers an immediate trade.'
  },
  {
    id: 'pirc', name: 'Pirc Defense', side: 'b', style: 'Flexible',
    idea: 'Let White take space, then use your knight and bishop to challenge the center.',
    line: 'e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7',
    notes: [
      'White takes a central square and may want to advance again.',
      'You guard e5 so White can’t easily chase a knight from f6 with a pawn.',
      'White takes more space, leaving the pawn on e4 undefended.',
      'Your knight attacks e4 and gets closer to the center.',
      'White brings out a knight to protect the e4 pawn.',
      'You clear a square for your bishop beside the knight.',
      'White’s other knight guards d4 and helps control e5.',
      'Your bishop backs up the knight on f6 and clears the way to castle.'
    ],
    plan: 'Castle if it’s safe. Look for a chance to attack the pawn on d4 by pushing a pawn to e5 or c5.',
    fork: 6, alt: 'f4 Bg7',
    why: 'White is preparing to push e5, so you back up the knight on f6 and get ready to castle.',
    fit: 'Your d-pawn guards e5, making it harder for White to chase a knight from f6.'
  },
  {
    id: 'petrov', name: 'Petrov’s Defense', side: 'b', style: 'Solid',
    idea: 'When White attacks your center pawn, attack theirs and learn when to take it.',
    line: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5',
    notes: [
      'White takes space and opens a path for the queen and bishop.',
      'You claim an equal share of the center and guard d4.',
      'White’s knight attacks your undefended pawn on e5.',
      'Your knight creates a threat of its own against e4.',
      'White takes your pawn, leaving the knight where you can chase it.',
      'You attack the knight first so it can’t stay in the middle when you take on e4.',
      'White pulls the knight back, leaving e4 unprotected.',
      'You win back the pawn and put your knight in the center.',
      'White opens the path for the c1 bishop and controls e5.',
      'Your pawn protects the knight on e4 and claims space.'
    ],
    plan: 'Bring your bishop from f8 to e7 and get ready to castle. Watch for White’s bishop coming to d3 to attack your knight.',
    fork: 4, alt: 'Nc3 Nc6',
    why: 'White protects e4, so you protect e5 and reach the Four Knights Game.',
    fit: 'White’s knight attacks e5, but White has left the pawn on e4 open to a counterattack.'
  },
  {
    id: 'philidor', name: 'Philidor Defense', side: 'b', style: 'Solid',
    idea: 'Protect your center pawn with another pawn, then bring out your pieces.',
    line: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6',
    notes: [
      'White puts a pawn in the center and opens a path for a bishop.',
      'You take space and guard d4 with your pawn.',
      'White brings a knight into the game and attacks e5.',
      'You protect e5, though your bishop on f8 now has less room.',
      'White attacks your pawn a second time and offers a trade.',
      'You exchange pawns and clear the e5 square for your pieces.',
      'White takes back with a knight that now sits in the center.',
      'Your knight attacks e4, giving White a pawn to defend.'
    ],
    plan: 'Move the bishop on f8 to e7 so you can castle. Bring out the other knight to help contest the center.',
    fork: 6, alt: 'Qxd4 Nc6',
    why: 'White’s queen is in the middle, so you can bring out a knight and attack it at the same time.',
    fit: 'With White’s knight attacking e5, your d-pawn can defend it and free the bishop on c8.'
  },
  {
    id: 'slav', name: 'Slav Defense', side: 'b', style: 'Solid',
    idea: 'Defend your center with the c-pawn and find an active square for your bishop.',
    line: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5',
    notes: [
      'White claims space and opens a path for the bishop on c1.',
      'You match White’s pawn and guard e4.',
      'White uses a side pawn to attack your central pawn.',
      'Your c-pawn guards d5 and leaves your e-pawn at home.',
      'White adds support to d4 and brings a knight closer to the center.',
      'You add another defender to d5 and keep watch over e4.',
      'White adds a second attacker to d5 and prepares to push e4.',
      'You take the offered pawn, knowing White may soon win it back.',
      'White guards b5, making it harder for you to protect the extra pawn.',
      'You bring out the bishop before moving your e-pawn and add more control over e4.'
    ],
    plan: 'Try moving your e-pawn to e6 so the bishop on f8 can get out. It’s fine to let White win back the pawn on c4.',
    fork: 4, alt: 'cxd5 cxd5',
    why: 'Taking back with your c-pawn keeps a pawn in the center and gives your knight the c6 square.',
    fit: 'White attacks d5 with the c-pawn, so you back up d5 without blocking your c8 bishop.'
  },
  {
    id: 'qgd', name: 'Queen’s Gambit Declined', side: 'b', style: 'Solid',
    idea: 'Keep your pawn in the center and get your king ready to castle.',
    line: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O',
    notes: [
      'White takes space in the center and guards e5.',
      'Your pawn meets White’s pawn and keeps watch over e4.',
      'White offers a side pawn to pull your pawn away from the center.',
      'You support d5 and open a path for the bishop on f8.',
      'White brings out a knight that attacks d5.',
      'You defend d5 again and take a step toward castling.',
      'White’s bishop aims at your queen through your knight, making the knight hard to move.',
      'Your bishop steps between the knight and queen, freeing the knight to move.',
      'White protects d4 and makes room for the bishop on f1.',
      'Your king moves behind its pawns and your rook comes closer to the center.'
    ],
    plan: 'Bring the knight from b8 to d7. Watch for a chance to push your c-pawn to c5 and attack d4.',
    fork: 6, alt: 'cxd5 exd5',
    why: 'Your e-pawn takes over on d5 and opens the way out for the bishop on c8.',
    fit: 'Against White’s c4 pawn, e6 protects d5 and opens the way for your bishop on f8.'
  },
  {
    id: 'kings', name: 'King’s Indian Defense', side: 'b', style: 'Flexible',
    idea: 'Give White room at first, castle early and then challenge the center with a pawn.',
    line: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O',
    notes: [
      'White starts building a center and guards e5.',
      'Your knight guards e4, making it harder for White to put a pawn there.',
      'White grabs more space and makes it harder for you to play d5.',
      'You make a home for your bishop on the long diagonal toward the center.',
      'White’s knight supports a pawn push to e4.',
      'Your bishop backs up the knight and clears the way for castling.',
      'White now has three pawns across the middle of the board.',
      'You guard e5, where your e-pawn could challenge White’s center.',
      'White’s knight protects d4 and helps control e5.',
      'You tuck your king away before opening up the center.'
    ],
    plan: 'If White brings the bishop to e2, try pushing your e-pawn to e5. It attacks d4 with support from your pawn on d6.',
    fork: 4, alt: 'g3 Bg7',
    why: 'While White makes room for a bishop, you can get yours out first and prepare to castle.',
    fit: 'Against White’s d4 and c4 pawns, g6 sets up a bishop that can target d4 once your knight moves.'
  },
  {
    id: 'nimzo', name: 'Nimzo-Indian Defense', side: 'b', style: 'Active',
    idea: 'Use a bishop to keep White’s knight in place and slow down a big pawn center.',
    line: 'd4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5',
    notes: [
      'White takes space and opens a path for the bishop on c1.',
      'Your knight guards e4 and d5.',
      'White takes more space and adds pressure to d5.',
      'Your e-pawn opens the diagonal from f8 to b4 for your bishop.',
      'White’s knight prepares to support a pawn on e4.',
      'Your bishop pins the knight, which can’t move because that would expose White’s king.',
      'White supports d4 and clears the way for the bishop on f1.',
      'You move your king to safety while your bishop keeps White’s knight in place.',
      'White’s bishop guards e4 and looks toward the pawns near your king.',
      'You challenge c4 and put another guard on e4.'
    ],
    plan: 'Watch the bishop on b4. If White attacks it with a pawn, consider trading it for the knight on c3.',
    fork: 6, alt: 'a3 Bxc3+',
    why: 'When the pawn attacks your bishop, you can trade it for the knight and give check.',
    fit: 'White’s c3 knight shields the king, so your bishop on b4 can stop that knight from moving.'
  },
  {
    id: 'dutch', name: 'Dutch Defense', side: 'b', style: 'Active',
    idea: 'Control a key center square with your f-pawn, then get your king to safety.',
    line: 'd4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O',
    notes: [
      'White takes central space and may want to play e4 next.',
      'You guard e4, but moving this pawn leaves your king more exposed.',
      'White makes room for a bishop on the long diagonal toward the center.',
      'Your knight adds a second guard to e4 and clears a square for castling.',
      'White’s bishop looks across the center toward your pawn on b7.',
      'Your g-pawn supports f5 and leaves a square for your own bishop.',
      'White’s knight supports d4 and clears the path for castling.',
      'Your bishop supports the knight and clears the last square needed to castle.',
      'White moves the king away from the middle of the board.',
      'Your king gets shelter near the bishop and your rook sits behind the f-pawn.'
    ],
    plan: 'Consider moving your d-pawn to d6. From there it can support a push to e5 to challenge White’s center.',
    fork: 2, alt: 'e4 fxe4',
    why: 'You can take the offered pawn, but expect White to bring out a knight and attack it quickly.',
    fit: 'After d4, guarding e4 with your f-pawn discourages White from building two center pawns.'
  }
];
