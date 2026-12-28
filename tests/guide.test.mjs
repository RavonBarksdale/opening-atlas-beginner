import test from 'node:test';
import assert from 'node:assert/strict';
import {Chess} from '../docs/vendor/chess.mjs';
import {byId, groups, initial, lessons, lineFor, mapFor, plain, styles, trace} from '../docs/routes.mjs';

function checkText(value, label) {
  assert.equal(typeof value, 'string', label);
  assert.ok(value.trim(), label);
  assert.doesNotMatch(value, /\uFFFD|\bundefined\b/, label);
}

test('the expanded library keeps the original openings on their original sides', () => {
  assert.ok(lessons.length >= 24);
  assert.equal(new Set(lessons.map(o => o.id)).size, lessons.length, 'duplicate ID');
  assert.equal(new Set(lessons.map(o => o.name)).size, lessons.length, 'duplicate name');
  for (const id of ['london', 'catalan', 'italian', 'queens']) assert.equal(byId[id]?.side, 'w', id);
  for (const id of ['kings', 'scandi', 'sicilian', 'french']) assert.equal(byId[id]?.side, 'b', id);
  assert.equal(initial, new Chess().fen());
});

for (const o of lessons) {
  test(o.id + ' has a complete lesson and a playable alternative at the same position', () => {
    assert.equal(byId[o.id], o);
    assert.ok(['w', 'b'].includes(o.side));
    for (const key of ['id', 'name', 'idea', 'plan', 'fit', 'why']) checkText(o[key], key);
    checkText(styles[o.style], 'style explanation');

    const main = o.line.split(' ');
    const alt = o.alt.split(' ');
    const f = o.fork;
    assert.ok(Number.isInteger(f) && f > 0 && f + 1 < main.length, 'branch needs a reply and answer');
    assert.equal(alt.length, 2, 'alternate reply and answer');
    assert.notEqual(alt[0], main[f], 'alternate reply must differ');
    assert.equal(o.notes.length, main.length);
    for (const i of main.keys()) checkText(o.notes[i], 'note for half-move ' + (i + 1));

    for (const alternate of [false, true]) {
      const expected = alternate ? [...main.slice(0, f), ...alt] : main;
      const line = lineFor(o, alternate);
      assert.equal(line, expected.join(' '));
      const game = new Chess();
      const moves = trace(line);
      assert.equal(moves.length, expected.length);
      for (const [i, san] of expected.entries()) {
        const actual = game.move(san, {strict: true});
        assert.equal(actual.san, san, 'canonical notation');
        assert.deepEqual(moves[i], actual, 'board state for ' + san);
        checkText(plain(actual), 'plain move description');
      }
      assert.notEqual(moves[f].color, o.side, 'opponent plays the reply');
      assert.equal(moves[f + 1].color, o.side, 'learner plays the answer');
      assert.equal(moves.at(-1).color, o.side, 'lesson ends on the learner’s move');
    }

    const decision = mapFor(o);
    assert.ok(groups.includes(decision), 'missing primary map position');
    assert.ok(decision.options.some(a => a.o === o && !a.leadIn && a.reason === o.fit));
  });
}

test('every map option is legal on the displayed board and matches the lesson’s exact move order', () => {
  assert.equal(new Set(groups.map(g => g.id)).size, groups.length);
  for (const g of groups) {
    checkText(g.context, 'position explanation');
    assert.ok(g.options.length, 'position needs a reply');
    const game = new Chess();
    const prefix = g.moves.map(m => m.san);
    for (const m of g.moves) assert.deepEqual(game.move(m.san, {strict: true}), m);
    assert.equal(g.fen, game.fen(), prefix.join(' '));
    assert.equal(g.side, game.turn(), 'side to move');
    for (const {o, reply, reason, leadIn} of g.options) {
      assert.equal(o, byId[o.id]);
      assert.equal(o.side, g.side, o.id);
      checkText(reason, o.id + ' response explanation');
      if (!leadIn) assert.equal(reason, o.fit);
      const main = o.line.split(' ');
      assert.deepEqual(main.slice(0, prefix.length), prefix, o.id);
      assert.equal(reply.san, main[prefix.length], o.id);
      assert.equal(reply.before, g.fen, o.id);
      const board = new Chess(g.fen);
      assert.deepEqual(reply, board.move(reply.san, {strict: true}), o.id);
      assert.equal(reply.after, board.fen(), o.id);
    }
  }
});

import {responses} from '../docs/routes.mjs';
test('each opening has two demonstrated responses for the opposing color', () => {
  assert.equal(responses.length, lessons.length);
  for(const [i, g] of responses.entries()) {
    assert.equal(g.id, groups.length + i);
    assert.equal(g.opening, lessons[i]);
    assert.notEqual(g.side, g.opening.side);
    assert.equal(g.options.length, 2);
    assert.notEqual(g.options[0].reply.san, g.options[1].reply.san);
    const start = new Chess();
    for (const m of g.moves) start.move(m.san, {strict:true});
    assert.equal(start.fen(), g.fen);
    assert.equal(start.turn(), g.side);
    for(const {reply,answer,reason} of g.options){
      checkText(reason, 'reason for response');
      const copy = new Chess(g.fen);
      assert.deepEqual(copy.move(reply.san, {strict:true}),reply);
      assert.deepEqual(copy.move(answer.san, {strict:true}),answer);
      assert.equal(answer.color,g.opening.side);
    }
  }
});


import {makeOpeningTree, pathKey, matchingLesson} from '../docs/routes.mjs';

const tree = makeOpeningTree();

test('each selectable branch is legal from its own board, with an unambiguous move history', () => {
  assert.equal(tree.root.fen, initial);
  assert.deepEqual([...tree.root.children.keys()], ['e4','d4','c4','Nf3']);
  for(const [key,node] of tree.index){
    assert.equal(key,pathKey(node.moves));
    const game=new Chess(node.fen);
    assert.equal(game.turn(),node.side);
    for(const [san,child] of node.children){
      assert.equal(child.parent,node);
      assert.equal(child.move.before,node.fen);
      const move=game.move(san,{strict:true});
      assert.equal(move.after,child.fen);
      assert.equal(child.key,(key+' '+san).trim());
      assert.equal(tree.index.get(child.key),child);
      assert.equal(child.move.from,move.from);
      assert.equal(child.move.to,move.to);
      checkText(child.title,child.key);
      checkText(child.reason,child.key);
      game.undo();
    }
  }
});
test('every main and alternate lesson can enter and resume at every exact move',()=>{
  for(const opening of lessons) for(const alternate of [false,true]){
    const moves=trace(lineFor(opening,alternate));
    let node=tree.root;
    for(const [i,move] of moves.entries()){
      node=node.children.get(move.san);
      assert.ok(node,opening.id+' '+i);
      assert.equal(node.fen,move.after);
      assert.equal(tree.index.get(pathKey(moves.slice(0,i+1))),node);
      const selected=matchingLesson(node,opening,alternate);
      assert.equal(selected.opening,opening);
      assert.equal(selected.alternate,alternate);
      const fallback=matchingLesson(node,byId.italian);
      assert.equal(lineFor(fallback.opening,fallback.alternate).split(' ').slice(0,i+1).join(' '),node.key);
    }
  }
});
test('the jump menu and the tree show the same positions, including shared branches',()=>{
  for(const g of [...groups,...responses]){
    const node=tree.index.get(pathKey(g.moves));
    assert.equal(g.fen,node.fen);
    for(const {reply} of g.options)assert.equal(node.children.get(reply.san).fen,reply.after);
  }
  const queen=tree.index.get('d4 d5 c4');
  assert.deepEqual([...queen.children.keys()].sort(),['c6','dxc4','e6']);
  assert.equal(matchingLesson(queen.children.get('e6'),byId.queens).opening,byId.queens);
  assert.equal(matchingLesson(queen.children.get('e6'),byId.qgd).opening,byId.qgd);
  assert.equal(matchingLesson(queen.children.get('dxc4'),byId.qgd).alternate,true);
  assert.deepEqual([...tree.index.get('e4 e5 Nf3 Nc6').children.keys()].sort(),['Bb5','Bc4','Nc3','d4']);
  assert.deepEqual([...tree.index.get('e4 c5').children.keys()].sort(),['Nf3','c3']);
});

