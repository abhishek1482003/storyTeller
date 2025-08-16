import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaArrowLeft, FaArrowRight, FaDownload, FaVolumeUp, FaVolumeMute, FaPlay, FaPause } from 'react-icons/fa';
import PDFGenerator from './PDFGenerator';

const ViewerContainer = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  min-height: 80vh;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #f0f0f0;
`;

const BackButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background: #5a6fd8;
    transform: translateY(-1px);
  }
`;

const Title = styled.h1`
  color: #333;
  font-size: 2rem;
  font-weight: 700;
  text-align: center;
  margin: 0;
`;

const Actions = styled.div`
  display: flex;
  gap: 1rem;
`;

const ActionButton = styled.button`
  background: ${props => props.primary ? '#667eea' : '#f8f9fa'};
  color: ${props => props.primary ? 'white' : '#333'};
  border: 2px solid ${props => props.primary ? '#667eea' : '#e1e5e9'};
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.primary ? '#5a6fd8' : '#e9ecef'};
    transform: translateY(-1px);
  }
`;

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  margin-bottom: 2rem;
`;

const PageContent = styled.div`
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  max-width: 800px;
  width: 100%;
  min-height: 400px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const PageImage = styled.img`
  width: 100%;
  max-width: 400px;
  height: 300px;
  object-fit: cover;
  border-radius: 12px;
  margin: 0 auto;
  display: block;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
`;

const PageText = styled.p`
  font-size: 1.2rem;
  line-height: 1.8;
  color: #333;
  text-align: center;
  margin: 0;
  font-weight: 500;
`;

const PageNumber = styled.div`
  background: #667eea;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.9rem;
`;

const Navigation = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 2rem;
`;

const NavButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background: #5a6fd8;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const AudioControls = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  justify-content: center;
  margin-top: 1rem;
`;

const AudioButton = styled.button`
  background: #28a745;
  color: white;
  border: none;
  padding: 0.75rem;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;

  &:hover {
    background: #218838;
    transform: scale(1.1);
  }

  &.muted {
    background: #dc3545;
    
    &:hover {
      background: #c82333;
    }
  }
`;

function StoryViewer({ story, onBack }) {
  const [currentPage, setCurrentPage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [speechSynthesis, setSpeechSynthesis] = useState(null);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      setSpeechSynthesis(window.speechSynthesis);
    }
  }, []);

  const handleNextPage = () => {
    if (currentPage < story.pages.length - 1) {
      setCurrentPage(currentPage + 1);
      if (speechSynthesis) {
        speechSynthesis.cancel();
      }
      setIsPlaying(false);
      setSpeaking(false);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      if (speechSynthesis) {
        speechSynthesis.cancel();
      }
      setIsPlaying(false);
      setSpeaking(false);
    }
  };

  const handlePlayAudio = () => {
    if (!speechSynthesis || isMuted) return;

    if (speaking) {
      speechSynthesis.cancel();
      setIsPlaying(false);
      setSpeaking(false);
    } else {
      const utterance = new SpeechSynthesisUtterance(story.pages[currentPage].text);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      utterance.volume = 1;
      
      // Try to use a female voice for children's stories
      const voices = speechSynthesis.getVoices();
      const femaleVoice = voices.find(voice => 
        voice.lang === 'en-US' && voice.name.includes('Female')
      ) || voices.find(voice => voice.lang === 'en-US') || voices[0];
      
      if (femaleVoice) {
        utterance.voice = femaleVoice;
      }

      utterance.onend = () => {
        setIsPlaying(false);
        setSpeaking(false);
      };

      utterance.onerror = () => {
        setIsPlaying(false);
        setSpeaking(false);
      };

      speechSynthesis.speak(utterance);
      setIsPlaying(true);
      setSpeaking(true);
    }
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
    if (speaking && speechSynthesis) {
      speechSynthesis.cancel();
      setIsPlaying(false);
      setSpeaking(false);
    }
  };

  const currentPageData = story.pages[currentPage];

  return (
    <ViewerContainer>
      <Header>
        <BackButton onClick={onBack}>
          <FaArrowLeft />
          Back to Generator
        </BackButton>
        <Title>{story.title}</Title>
        <Actions>
          <ActionButton onClick={handleMuteToggle} className={isMuted ? 'muted' : ''}>
            {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
            {isMuted ? 'Unmute' : 'Mute'}
          </ActionButton>
          <ActionButton onClick={() => PDFGenerator.testImageGeneration()}>
            Test Images
          </ActionButton>
          <ActionButton primary onClick={() => PDFGenerator.generatePDF(story)}>
            <FaDownload />
            Download PDF
          </ActionButton>
        </Actions>
      </Header>

      <PageContainer>
        <PageNumber>Page {currentPage + 1} of {story.pages.length}</PageNumber>
        
        <PageContent>
          <PageImage 
            src={currentPageData.imageUrl} 
            alt={`Page ${currentPage + 1} illustration`}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x300/667eea/ffffff?text=Story+Illustration';
            }}
          />
          <PageText>{currentPageData.text}</PageText>
        </PageContent>

        <AudioControls>
          <AudioButton onClick={handlePlayAudio} disabled={isMuted}>
            {isPlaying ? <FaPause /> : <FaPlay />}
          </AudioButton>
          {isMuted && <span style={{ color: '#dc3545', fontWeight: 600 }}>Audio Muted</span>}
        </AudioControls>
      </PageContainer>

      <Navigation>
        <NavButton 
          onClick={handlePrevPage} 
          disabled={currentPage === 0}
        >
          <FaArrowLeft />
          Previous Page
        </NavButton>
        
        <NavButton 
          onClick={handleNextPage} 
          disabled={currentPage === story.pages.length - 1}
        >
          Next Page
          <FaArrowRight />
        </NavButton>
      </Navigation>
    </ViewerContainer>
  );
}

export default StoryViewer;
