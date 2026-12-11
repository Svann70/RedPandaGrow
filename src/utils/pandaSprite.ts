import { AccessoryId, GrowthStage, PandaPose } from '../types/game';

export function getPandaFallbackSrc(stage: GrowthStage, pose: PandaPose): string {
  return stage === 'playful'
    ? `/assets/panda/${pose}.png`
    : `/assets/panda/stages/${stage}/${pose}.png`;
}

export function getPandaSpriteSrc(
  stage: GrowthStage,
  pose: PandaPose,
  accessory: AccessoryId,
): string {
  if (accessory === 'none') {
    return getPandaFallbackSrc(stage, pose);
  }
  return stage === 'playful'
    ? `/assets/panda/dressed/${pose}-${accessory}.png`
    : `/assets/panda/stages/${stage}/dressed/${pose}-${accessory}.png`;
}
