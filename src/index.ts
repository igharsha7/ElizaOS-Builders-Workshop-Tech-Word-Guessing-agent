import { logger, type IAgentRuntime, type Project, type ProjectAgent } from '@elizaos/core';
import starterPlugin from './plugin.ts';
import { character } from './character.ts';
import { techWordHintCharacter } from './tech-word-hint-character.ts';

const initCharacter = ({ runtime }: { runtime: IAgentRuntime }) => {
  logger.info('Initializing character');
  logger.info({ name: character.name }, 'Name:');
};

const initTechWordHintCharacter = ({ runtime }: { runtime: IAgentRuntime }) => {
  logger.info('Initializing tech word hint character');
  logger.info({ name: techWordHintCharacter.name }, 'Name:');
};

export const projectAgent: ProjectAgent = {
  character,
  init: async (runtime: IAgentRuntime) => await initCharacter({ runtime }),
  // plugins: [starterPlugin], <-- Import custom plugins here
};

export const techWordHintAgent: ProjectAgent = {
  character: techWordHintCharacter,
  init: async (runtime: IAgentRuntime) => await initTechWordHintCharacter({ runtime }),
  // plugins: [starterPlugin], <-- Import custom plugins here
};

const project: Project = {
  agents: [projectAgent, techWordHintAgent],
};

export { character } from './character.ts';
export { techWordHintCharacter } from './tech-word-hint-character.ts';

export default project;
