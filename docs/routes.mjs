import {Chess} from './vendor/chess.mjs';
import {white} from './white.mjs';
import {black} from './black.mjs';

export const names = {p:'pawn', n:'knight', b:'bishop', r:'rook', q:'queen', k:'king'};
export const color = side => side === 'w' ? 'White' : 'Black';
export const initial = new Chess().fen();
export const lessons = [...white, ...black];
export const byId = Object.fromEntries(lessons.map(o => [o.id, o]));
export const styles = {
  Active: 'Put pressure on a pawn or piece early.',
  Solid: 'Build a defended center and get your king safe.',
  Flexible: 'Bring pieces out and adapt to the other side’s moves.'
};

export function trace(line) {
  const game = new Chess();
  return line.split(' ').map(san => game.move(san, {strict:true}));
}
export function lineFor(o, alternate = false) {
  const moves = o.line.split(' ');
  return alternate ? [...moves.slice(0, o.fork), ...o.alt.split(' ')].join(' ') : o.line;
}
export function notation(moves) {
  return moves.map((m,i) => (i % 2 ? '' : (i / 2 + 1) + '. ') + m.san).join(' ');
}
export function plain(m) {
  if (m.san.startsWith('O-O')) return 'Castle kingside';
  const piece = names[m.piece];
  const verb = m.captured ? ' takes on ' : ' to ';
  return piece[0].toUpperCase() + piece.slice(1) + verb + m.to + (m.san.endsWith('+') ? ' with check' : '');
}

// A response can only be attached to the position immediately before that move.
// Keys are full, ordered SAN prefixes, not the names of opposing openings.
const decisions = [
  ['w','e4 e5 Nf3 Nc6','Black defends the e5 pawn with a knight.', ['italian','spanish','scotch','four']],
  ['w','e4 e5','Black matches your center pawn.', ['vienna','bishops',['italian','Attack the pawn on e5. If Black defends it with Nc6, you can bring out your bishop.']]],
  ['w','d4 d5','Black stops your d-pawn in its tracks.', ['london','queens',['colle','Support d4 with a knight. If Black replies Nf6, you can build the Colle setup.']]],
  ['w','d4 d5 Nf3 Nf6','Both knights have come out to support the center.', ['colle']],
  ['w','d4 Nf6 c4 e6','Black prepares to challenge your two pawns.', ['catalan']],
  ['w','Nf3 d5','Black occupies the center after your knight move.', ['reti']],
  ['w','','White makes the first move.', [
    ['italian','Claim space and clear a path for your bishop. Look for the Italian if Black follows with e5 and Nc6.'],
    ['london','Open the way for your bishop on c1 and control e5. You can build the London if the bishop can get out safely.'],
    'english',['reti','Cover e5 and d4 with your knight and wait to see where Black puts a pawn.']
  ]],
  ['b','e4','White starts with the king’s pawn.', ['sicilian','french','caro','scandi','pirc',['petrov','Match White in the center. If White attacks e5 with Nf3, you can counterattack with Nf6.']]],
  ['b','e4 e5 Nf3','White’s knight attacks your e5 pawn.', ['petrov','philidor']],
  ['b','d4','White starts with the queen’s pawn.', [
    ['slav','Meet White in the center. If White challenges your pawn with c4, you can defend with c6.'],
    ['kings','Control e4 before committing a pawn. If White adds c4, you can prepare your bishop with g6.'],'dutch'
  ]],
  ['b','d4 d5 c4','White offers a pawn to draw yours away from d5.', ['slav','qgd']],
  ['b','d4 Nf6 c4','White has two pawns reaching into the center.', ['kings',['nimzo','Open the path for your bishop. If White develops the knight to c3, Bb4 can hold it in place.']]],
  ['b','d4 Nf6 c4 e6 Nc3','White’s knight supports a push to e4.', ['nimzo']]
];

export const groups = decisions.map(([side, prefix, context, entries], id) => {
  const moves = prefix ? trace(prefix) : [];
  const fen = moves.at(-1)?.after || initial;
  const options = entries.map(entry => {
    const [key, reason] = Array.isArray(entry) ? entry : [entry];
    const o = byId[key];
    const reply = trace(o.line)[moves.length];
    if (reply.before !== fen || reply.color !== side || o.side !== side) {
      throw new Error('Position mismatch for ' + key);
    }
    return {o, reply, reason:reason || o.fit, leadIn: !!reason};
  });
  return {side, id, moves, fen, options, context};
});
export const mapFor = o => groups.find(g => g.options.some(a => a.o === o && !a.leadIn));


// For the player across the board, compare two moves in the exact position
// where the lesson branches. Both continuations come from the tested lines.
const counterplans = {
  italian: ['Aim at f2 with your own bishop while you get ready to castle.', 'Attack the pawn on e4 before White can defend it with a pawn.'],
  spanish: ['Make the bishop decide whether to retreat or take the knight.', 'Challenge the e4 pawn while the white bishop is busy on b5.'],
  scotch: ['Add a second attack on the knight that just took on d4.', 'Bring out a knight with an attack on e4.'],
  four: ['Copy the pressure on the knight that defends the center.', 'Aim at f2 now that the route from f8 is clear.'],
  vienna: ['Attack the defended e4 pawn and clear a square for castling.', 'Protect your own e5 pawn before bringing the other knight out.'],
  bishops: ['Attack e4 before White’s knight can defend it.', 'Aim at f2 just as White’s bishop aims at f7.'],
  london: ['Reinforce d5 and get in the way of a future e4 push.', 'Challenge d4 immediately, before White has built the pawn triangle.'],
  queens: ['Keep your pawn on d5 by backing it up with the e-pawn.', 'Accept the offered pawn and let White spend time winning it back.'],
  colle: ['Support d5 and open the path for your bishop on f8.', 'Attack d4 while White is still arranging the pieces behind it.'],
  catalan: ['Get ready to castle while keeping the pawn on d5.', 'Trade your d-pawn for the pawn on c4, knowing that the diagonal may open.'],
  english: ['Take space on the side of the center White’s pawn does not cover.', 'Match the flank move and make it harder for White to put a pawn on d4.'],
  reti: ['Keep your pawn on d5 with another pawn behind it.', 'Advance past the attacking pawn and take room away from the b1 knight.'],
  sicilian: ['Bring out a knight to support a push to d4.', 'Prepare d4 with a pawn so you can take back with a pawn.'],
  french: ['Take more space and keep Black’s knight away from f6.', 'Trade pawns to open the center before it gets blocked.'],
  caro: ['Take space and deny the f6 square to Black’s knight.', 'Open up lines for your pieces by trading in the center.'],
  scandi: ['Occupy the center with a pawn. Your knight now shields your king from the queen.', 'Guard d4 with a knight before moving your d-pawn.'],
  pirc: ['Protect d4 and get closer to castling.', 'Support an advance to e5, at the cost of moving a pawn near your king.'],
  petrov: ['Take the loose pawn. Expect Black to chase your knight and win a pawn back.', 'Guard e4 first and invite a position with all four knights in play.'],
  philidor: ['Win the pawn back with a knight and keep your queen safe at home.', 'Recover the pawn with your queen, but watch for a knight attack.'],
  slav: ['Add a defender to d4 while developing a knight.', 'Trade the c-pawn and remove the tension between c4 and d5.'],
  qgd: ['Put the bishop on a line with Black’s knight and queen.', 'Trade in the center and open the c-file for a rook later.'],
  kings: ['Support e4 with the knight so you can build a big center.', 'Make room for a bishop on g2 to help control the long diagonal.'],
  nimzo: ['Protect d4 and free the bishop on f1 without moving the pinned knight.', 'Force the bishop to decide whether to retreat or take your knight.'],
  dutch: ['Prepare a bishop on g2 to put pressure along the diagonal toward b7.', 'Offer a pawn for the chance to bring your pieces out quickly.']
};
export const responses = lessons.map((opening,id) => {
  const main = trace(opening.line);
  const branch = trace(lineFor(opening,true));
  const moves = main.slice(0,opening.fork);
  const fen = moves.at(-1).after;
  const side = main[opening.fork].color;
  const options = [main,branch].map((line,i) => ({
    reply:line[opening.fork], answer:line[opening.fork+1], reason:counterplans[opening.id][i]
  }));
  return {side, id:groups.length+id, moves, fen, options, opening};
});


// One node for each exact move history. Two openings can share a branch,
// but a reply must have been played from this node's position.
export const pathKey = moves => moves.map(m => m.san).join(' ');
const keyIdeas = {
  'e4':['King’s pawn','White claims the center and opens a path for the bishop on f1.'],
  'd4':['Queen’s pawn','White takes space, controls e5 and opens a path for the bishop on c1.'],
  'c4':['English Opening','White controls d5 from the side and keeps both center pawns at home.'],
  'Nf3':['King’s knight','The knight covers d4 and e5. If Black plays d5, White can try the Réti with c4.'],
  'e4 e5':['Open Game','Black matches White in the center and opens a path for the bishop on f8.'],
  'e4 e5 Nf3':['Attack e5','White attacks the e5 pawn and brings a knight into play.'],
  'e4 e5 Nf3 Nc6':['Defend e5','Black protects the e5 pawn with a knight. White can now choose how to put pressure on the center.'],
  'e4 e5 Nf3 Nc6 Nc3':['Toward Four Knights','White defends the e4 pawn. If Black plays Nf6, all four knights will be out.'],
  'd4 d5':['Queen’s Pawn Game','Black stops the d-pawn and takes control of e4.'],
  'd4 Nf6':['Indian defenses','Black controls e4 with a knight and keeps both center pawns free.'],
  'd4 d5 Nf3':['Support d4','The knight guards d4. After Nf6, White can play e3 to build the Colle setup.'],
  'd4 d5 c4 dxc4':['Gambit accepted','Black captures the offered pawn. White can use e3 to open a path for the bishop to take it back.'],
  'd4 Nf6 c4 e6':['Prepare the bishop','Black opens a path for the f8 bishop. If White plays Nc3, Black can pin it with Bb4.'],
  'd4 Nf6 c4 e6 Nc3':['Support e4','The knight helps White push a pawn to e4, but Black can pin it with Bb4.']
};
export function makeOpeningTree() {
  const index = new Map();
  const choices = new Map();
  for(const g of [...groups,...responses]) {
    for(const option of g.options){
      const key = pathKey([...g.moves,option.reply]);
      if(!choices.has(key) || option.o) choices.set(key,option);
    }
  }
  function position(parent, move) {
    const moves = parent ? [...parent.moves,move] : [];
    const key = pathKey(moves);
    const fen = move?.after ?? initial;
    const node = {parent, move, moves, key, fen, side:fen.split(' ')[1], children:new Map(), lines:[]};
    index.set(key,node);
    return node;
  }
  const root = position(null,null);
  for(const opening of lessons) {
    for(const alternate of [false,true]) {
      const line = {opening,alternate};
      let here=root;
      for(const [ply,move] of trace(lineFor(opening,alternate)).entries()) {
        if(move.before!==here.fen || move.color!==here.side) throw Error('Wrong branch at '+here.key);
        if(!here.children.has(move.san)) {
          const node=position(here,move);
          const option=choices.get(node.key);
          const note = alternate && ply === opening.fork+1 ? opening.why : opening.notes[ply];
          node.title = keyIdeas[node.key]?.[0] || option?.o?.name || plain(move);
          node.reason = keyIdeas[node.key]?.[1] || option?.reason || note;
          node.named = !!keyIdeas[node.key] || !!option?.o;
          here.children.set(move.san,node);
        }
        here=here.children.get(move.san);
        here.lines.push(line);
      }
    }
  }
  return {root,index};
}
export function matchingLesson(node, preferred, alternate=false) {
  const same = node.lines.filter(l=>l.opening===preferred);
  return same.find(l=>l.alternate===alternate) || same[0] || node.lines[0];
}

