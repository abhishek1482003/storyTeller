import React, { useState } from 'react';
import styled from 'styled-components';
import StoryGenerator from './components/StoryGenerator';
import StoryViewer from './components/StoryViewer';
import Header from './components/Header';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  font-family: 'Inter', sans-serif;
`;

const MainContent = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`;

function App() {
  const [currentStory, setCurrentStory] = useState(null);
  const [isViewing, setIsViewing] = useState(false);

  const handleStoryGenerated = (story) => {
    setCurrentStory(story);
    setIsViewing(true);
  };

  const handleBackToGenerator = () => {
    setIsViewing(false);
  };

  return (
    <AppContainer>
      <Header />
      <MainContent>
        {!isViewing ? (
          <StoryGenerator onStoryGenerated={handleStoryGenerated} />
        ) : (
          <StoryViewer 
            story={currentStory} 
            onBack={handleBackToGenerator}
          />
        )}
      </MainContent>
    </AppContainer>
  );
}

export default App;
