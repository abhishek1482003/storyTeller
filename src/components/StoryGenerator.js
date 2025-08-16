import React, { useState } from 'react';
import styled from 'styled-components';
import { FaMagic, FaSpinner, FaLightbulb } from 'react-icons/fa';
import { generateStory } from '../services/aiService';

const GeneratorContainer = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
`;

const Title = styled.h1`
  text-align: center;
  color: #333;
  margin-bottom: 1rem;
  font-size: 2.5rem;
  font-weight: 700;
`;

const Subtitle = styled.p`
  text-align: center;
  color: #666;
  margin-bottom: 2rem;
  font-size: 1.1rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-weight: 600;
  color: #333;
  font-size: 1rem;
`;

const TextArea = styled.textarea`
  padding: 1rem;
  border: 2px solid #e1e5e9;
  border-radius: 12px;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical;
  min-height: 120px;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const Button = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
  color: #667eea;
`;

const Spinner = styled(FaSpinner)`
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

const ExamplesContainer = styled.div`
  margin-top: 2rem;
  padding: 1.5rem;
  background: rgba(102, 126, 234, 0.05);
  border-radius: 12px;
  border-left: 4px solid #667eea;
`;

const ExamplesTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #333;
  margin-bottom: 1rem;
  font-size: 1.2rem;
`;

const ExamplePrompt = styled.div`
  background: white;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 0.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid #e1e5e9;

  &:hover {
    background: #f8f9fa;
    border-color: #667eea;
  }
`;

const examplePrompts = [
  "A brave little mouse who discovers a magical garden and makes friends with talking flowers",
  "A young dragon who learns to fly and helps other animals in the forest",
  "A magical cat who can turn invisible and solves mysteries in a small town",
  "A friendly robot who learns about emotions and friendship from children"
];

function StoryGenerator({ onStoryGenerated }) {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsGenerating(true);
    try {
      const story = await generateStory(prompt);
      onStoryGenerated(story);
    } catch (error) {
      console.error('Error generating story:', error);
      alert('Failed to generate story. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExampleClick = (examplePrompt) => {
    setPrompt(examplePrompt);
  };

  return (
    <GeneratorContainer>
      <Title>Create Your Story</Title>
      <Subtitle>
        Describe your story idea and our AI will create a magical 5-page children's book for you!
      </Subtitle>

      <Form onSubmit={handleSubmit}>
        <InputGroup>
          <Label htmlFor="story-prompt">Story Prompt</Label>
          <TextArea
            id="story-prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe your story idea here... For example: A brave little mouse who discovers a magical garden and makes friends with talking flowers"
            disabled={isGenerating}
          />
        </InputGroup>

        <Button type="submit" disabled={isGenerating || !prompt.trim()}>
          {isGenerating ? (
            <>
              <Spinner />
              AI is Creating Your Story...
            </>
          ) : (
            <>
              <FaMagic />
              Generate Story with AI
            </>
          )}
        </Button>
      </Form>

      <ExamplesContainer>
        <ExamplesTitle>
          <FaLightbulb />
          Story Ideas to Get You Started
        </ExamplesTitle>
        {examplePrompts.map((example, index) => (
          <ExamplePrompt
            key={index}
            onClick={() => handleExampleClick(example)}
          >
            {example}
          </ExamplePrompt>
        ))}
      </ExamplesContainer>
    </GeneratorContainer>
  );
}

export default StoryGenerator;
