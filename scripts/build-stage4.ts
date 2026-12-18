import { stage4CalculatorSpecs } from '../src/data/calculatorRegistry/stage4/index.ts';
import { synthesizeSeedsForStage } from './domain-narrative-engine.ts';
import { writeStageArtifacts } from './stage-builder-utils.ts';

const stage4Seeds = synthesizeSeedsForStage(stage4CalculatorSpecs);
writeStageArtifacts(4, stage4Seeds, stage4CalculatorSpecs, {
  baselineCount: 3000,
  preserveLimit: 3000,
});
