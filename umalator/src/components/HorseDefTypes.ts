import { Record } from "immutable";
import { SortedSet } from "immutable-sorted";

import skill_meta from "@data/skill_meta.json";

function skillmeta(id: string) {
  // handle the fake skills (e.g., variations of Sirius unique) inserted by make_skill_data with ids like 100701-1
  return skill_meta[id.split("-")[0]];
}

export function isTrainingSkill(id: string): boolean {
  const meta = skillmeta(id);
  return !!meta && !meta.unavailableInTraining;
}

function skillComparator(a, b) {
  const xMeta = skillmeta(a) || {};
  const yMeta = skillmeta(b) || {};

  // 如果没有 order，就认为是 +Infinity，排到最后
  const x = xMeta.order !== undefined ? xMeta.order : Infinity;
  const y = yMeta.order !== undefined ? yMeta.order : Infinity;

  // 先按 order 排，再按 id 排
  return +(y < x) - +(x < y) || +(b < a) - +(a < b);
}

function exclusiveGroup(id: string) {
  const meta = skillmeta(id);
  // Debuffs may be equipped by several opponents.
  return meta && !meta.iconId.startsWith("3") ? meta.groupId : undefined;
}

export type SkillChange = {
  id: string;
  from: string | null;
  kind: "learn" | "upgrade" | "remove";
};

export function planSkillChange(skills: SortedSet<string>, id: string): SkillChange | null {
  const target = skillmeta(id);
  if (!isTrainingSkill(id)) return null;
  if (target.groupRate < 0) {
    return skills.has(id) ? { id, from: id, kind: "remove" } : null;
  }
  // SkillSet orders stronger tiers first. A repeated opponent debuff may
  // have several copies; an upgrade replaces a single copy.
  const from = skills.find(existing => skillmeta(existing)?.groupId === target.groupId);
  if (!from) return { id, from: null, kind: "learn" };
  if (target.groupRate <= skillmeta(from).groupRate) return null;
  return { id, from, kind: "upgrade" };
}

export function applySkillChange(skills: SortedSet<string>, change: SkillChange) {
  const remaining = change.from ? skills.delete(change.from) : skills;
  return change.kind === "remove" ? remaining : remaining.add(change.id);
}

export function SkillSet(iterable: Iterable<string>): SortedSet<string> {
  // For older configurations with two tiers, the higher tier sorts first.
  const seen = new Set<number>();
  return SortedSet<string>(iterable, skillComparator).filter(id => {
    if (!isTrainingSkill(id)) return false;
    const group = exclusiveGroup(id);
    if (group === undefined) return true;
    if (seen.has(group)) return false;
    seen.add(group);
    return true;
  });
}

export class HorseState extends Record({
  outfitId: "",
  speed: 1500,
  stamina: 1200,
  power: 1200,
  guts: 1200,
  wisdom: 1200,
  strategy: "Senkou",
  distanceAptitude: "S",
  surfaceAptitude: "A",
  strategyAptitude: "A",
  skills: SkillSet([]),
}) {}
