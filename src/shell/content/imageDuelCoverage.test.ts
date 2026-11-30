import { readdirSync, readFileSync } from 'node:fs';
import * as path from 'node:path';
import { AGE_BANDS } from '../concerns';
import { CALM_HANDS_NODE, isImageDuelQuestion, nodeForDog } from '../nodes/content';
import { loadPackFromDisk } from './loader';
import { parseNodeMarkdown } from './parser';
import { resolvePack } from './resolver';
import { setActiveContent } from './runtime';

const BETA = path.join(__dirname, '../../../content/beta');
const pack = loadPackFromDisk(BETA);
const nodeIds = readdirSync(path.join(BETA, 'nodes')).sort();
const LANGUAGES = ['es', 'en'] as const;

afterEach(() => setActiveContent(null));

// The onboarding introductory Node is built into the app, so every Node of the pack is held to the rule.
describe('one Image Duel in every Node Checkpoint (beta)', () => {
  it('covers every Node folder of the pack', () => {
    expect(nodeIds.length).toBeGreaterThan(0);
    expect(Object.keys(pack.nodes).sort()).toEqual(nodeIds);
  });

  describe.each(LANGUAGES)('in %s', (lang) => {
    const resolved = resolvePack(pack, lang);

    it.each(nodeIds)('%s asks three questions, exactly one of them an Image Duel with its own words and pictures', (id) => {
      const checkpoint = resolved.nodes.find((n) => n.id === id)!.checkpoint;
      expect(checkpoint).toHaveLength(3);
      const duels = checkpoint.map((q, i) => (isImageDuelQuestion(q) ? i : -1)).filter((i) => i >= 0);
      expect(duels).toHaveLength(1);

      // read the language file itself: the resolver would fill a missing English text with the Spanish one
      const words = parseNodeMarkdown(readFileSync(path.join(BETA, 'nodes', id, `${lang}.md`), 'utf8')).checkpoint?.[duels[0]];
      expect(words?.question).toBeTruthy();
      expect(words?.options.map((o) => !!o.text)).toEqual([true, true]);
      expect(words?.explanation).toBeTruthy();

      const duel = checkpoint[duels[0]];
      if (!isImageDuelQuestion(duel)) throw new Error('not a duel');
      for (const image of duel.images) expect(pack.nodes[id].files).toContain(`media/${image.art}`);
    });
  });

  it.each([null, ...AGE_BANDS])('keeps the "calm hands" duel in its own words for the age band %s', (ageBand) => {
    const resolved = resolvePack(pack, 'es');
    setActiveContent({ channel: 'beta', isBaseline: false, contentVersion: pack.pack.contentVersion ?? 1, pack, resolved, language: 'es' });
    const authored = resolved.nodes.find((n) => n.id === CALM_HANDS_NODE.id)!.checkpoint.find(isImageDuelQuestion);
    const played = nodeForDog(CALM_HANDS_NODE, { ageBand, completedNodes: [] }).checkpoint.find(isImageDuelQuestion);
    expect(authored).toBeDefined();
    expect(played).toEqual(authored);
  });
});
