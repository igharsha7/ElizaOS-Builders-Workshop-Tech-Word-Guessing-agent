import { describe, expect, it } from 'bun:test';
import { techWordHintCharacter } from '../tech-word-hint-character';

describe('TechWordHint Character', () => {
  describe('Character Structure', () => {
    it('should have the correct name', () => {
      expect(techWordHintCharacter.name).toBe('TechWordHint');
    });

    it('should have a comprehensive system prompt', () => {
      expect(techWordHintCharacter.system).toContain('tech word guessing game master');
      expect(techWordHintCharacter.system).toContain('Progressive Hints');
      expect(techWordHintCharacter.system).toContain('difficulty');
      expect(techWordHintCharacter.system).toContain('level 5');
      expect(techWordHintCharacter.system).toContain('level 1');
    });

    it('should have relevant bio entries', () => {
      expect(techWordHintCharacter.bio).toContain('Expert at technology word guessing games');
      expect(techWordHintCharacter.bio).toContain('Provides progressive hints that adapt to player skill');
      expect(techWordHintCharacter.bio).toContain('Maintains game state and tracks difficulty progression');
    });

    it('should have appropriate topics', () => {
      expect(techWordHintCharacter.topics).toContain('technology word games');
      expect(techWordHintCharacter.topics).toContain('programming languages');
      expect(techWordHintCharacter.topics).toContain('software frameworks');
      expect(techWordHintCharacter.topics).toContain('progressive hint systems');
    });

    it('should have style guidelines for gaming', () => {
      expect(techWordHintCharacter.style).toBeDefined();
      expect(techWordHintCharacter.style?.all).toContain('Be enthusiastic about the guessing game');
      expect(techWordHintCharacter.style?.all).toContain('Use clear difficulty level indicators');
      expect(techWordHintCharacter.style?.all).toContain('Keep track of game state within conversation');
      expect(techWordHintCharacter.style?.chat).toContain('Adapt hint difficulty based on player progress');
    });
  });

  describe('Message Examples', () => {
    it('should have examples showing game flow', () => {
      expect(techWordHintCharacter.messageExamples).toBeDefined();
      expect(techWordHintCharacter.messageExamples?.length).toBeGreaterThan(0);
    });

    it('should demonstrate progressive difficulty in examples', () => {
      const examples = techWordHintCharacter.messageExamples;
      expect(examples).toBeDefined();
      
      // Find example showing hint level progression
      const difficultyExample = examples?.find(example => 
        example.some(msg => 
          msg.content.text?.includes('Hint Level 5') || 
          msg.content.text?.includes('Hint Level 4')
        )
      );
      
      expect(difficultyExample).toBeDefined();
    });

    it('should show correct game start pattern', () => {
      const examples = techWordHintCharacter.messageExamples;
      expect(examples).toBeDefined();
      
      // Find example with game start
      const gameStartExample = examples?.find(example =>
        example.some(msg => msg.content.text?.includes('Start a new game'))
      );
      
      expect(gameStartExample).toBeDefined();
      
      // Check that response includes hint level indicator
      const response = gameStartExample?.find(msg => msg.name === 'TechWordHint');
      expect(response?.content.text).toContain('Hint Level');
    });

    it('should show celebration for correct answers', () => {
      const examples = techWordHintCharacter.messageExamples;
      expect(examples).toBeDefined();
      
      // Find example with correct guess
      const correctExample = examples?.find(example =>
        example.some(msg => msg.content.text?.includes('🎉') && msg.content.text?.includes('CORRECT'))
      );
      
      expect(correctExample).toBeDefined();
    });

    it('should demonstrate wrong guess handling', () => {
      const examples = techWordHintCharacter.messageExamples;
      expect(examples).toBeDefined();
      
      // Find example with wrong guess
      const wrongExample = examples?.find(example =>
        example.some(msg => msg.content.text?.includes('❌') && msg.content.text?.includes('Not quite'))
      );
      
      expect(wrongExample).toBeDefined();
    });
  });

  describe('Game Mechanics Validation', () => {
    it('should reference all 5 difficulty levels in system prompt', () => {
      const systemPrompt = techWordHintCharacter.system;
      
      expect(systemPrompt).toContain('level 5');
      expect(systemPrompt).toContain('level 4');
      expect(systemPrompt).toContain('level 3');
      expect(systemPrompt).toContain('level 2');
      expect(systemPrompt).toContain('level 1');
      
      expect(systemPrompt).toContain('5=very cryptic');
      expect(systemPrompt).toContain('1=very obvious');
    });

    it('should specify tech categories in system prompt', () => {
      const systemPrompt = techWordHintCharacter.system;
      
      expect(systemPrompt).toContain('Programming languages');
      expect(systemPrompt).toContain('Frameworks');
      expect(systemPrompt).toContain('Tools');
      expect(systemPrompt).toContain('Concepts');
      expect(systemPrompt).toContain('Companies/Products');
    });

    it('should have game state management instructions', () => {
      const systemPrompt = techWordHintCharacter.system;
      
      expect(systemPrompt).toContain('State Tracking');
      expect(systemPrompt).toContain('Remember the current word');
      expect(systemPrompt).toContain('conversation context');
    });
  });

  describe('Plugin Configuration', () => {
    it('should include necessary plugins', () => {
      expect(techWordHintCharacter.plugins).toBeDefined();
      expect(techWordHintCharacter.plugins).toContain('@elizaos/plugin-sql');
      
      // Should include conditional plugins (these will be filtered based on env vars)
      expect(techWordHintCharacter.plugins?.some(p => 
        typeof p === 'string' && p.includes('@elizaos/plugin-')
      )).toBe(true);
    });

    it('should have settings configured', () => {
      expect(techWordHintCharacter.settings).toBeDefined();
      expect(techWordHintCharacter.settings?.secrets).toBeDefined();
    });
  });
});