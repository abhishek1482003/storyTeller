// Gemini AI service for story generation
const GEMINI_API_KEY = 'AIzaSyB9KSN5Tsn-wZua99GtnxnjCstAITw3L-U';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

const generateStoryTextWithGemini = async (prompt) => {
  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are a children's book author. Create a 5-page story based on this prompt: "${prompt}". 
            
            Requirements:
            - Create exactly 5 pages with detailed content
            - Each page should have 3-4 sentences suitable for children aged 3-8
            - Maintain consistent characters throughout the story
            - Make it engaging, educational, and magical
            - Use simple, clear language with descriptive details
            - Include dialogue and action to make the story come alive
            
            Format your response as 5 separate paragraphs, each representing one page of the story.
            Make each page substantial and engaging.`
          }]
        }],
        generationConfig: {
          temperature: 0.9,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1500,
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
      throw new Error('Invalid response from Gemini API');
    }

    const storyText = data.candidates[0].content.parts[0].text;
    
    // Better parsing of the story into pages
    let pages = [];
    
    // Try different splitting methods
    if (storyText.includes('\n\n')) {
      pages = storyText.split('\n\n').filter(page => page.trim());
    } else if (storyText.includes('\n')) {
      pages = storyText.split('\n').filter(page => page.trim());
    } else {
      // If no clear separation, split by sentences and group them
      const sentences = storyText.split(/[.!?]+/).filter(s => s.trim().length > 10);
      const sentencesPerPage = Math.ceil(sentences.length / 5);
      
      for (let i = 0; i < 5; i++) {
        const start = i * sentencesPerPage;
        const end = Math.min(start + sentencesPerPage, sentences.length);
        const pageSentences = sentences.slice(start, end);
        pages.push(pageSentences.join('. ') + '.');
      }
    }
    
    // Ensure we have exactly 5 pages
    while (pages.length < 5) {
      pages.push("The story continues with more magical adventures and wonderful discoveries that will amaze everyone who reads it.");
    }
    
    // Trim to exactly 5 pages
    pages = pages.slice(0, 5);
    
    // Ensure each page has substantial content
    pages = pages.map(page => {
      if (page.length < 50) {
        return page + " The adventure grows more exciting with each turn of the page.";
      }
      return page;
    });

    return pages;

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    // Fallback to mock data if API fails
    return generateFallbackStory(prompt);
  }
};

const generateFallbackStory = (prompt) => {
  // Fallback story templates if Gemini API fails
  const storyTemplates = {
    adventure: [
      "Once upon a time, there was a brave little mouse named Max who lived in a cozy hole under an old oak tree. Max loved to explore and discover new things, and every day he would venture out to see what exciting adventures awaited him in the big world beyond his home.",
      "One sunny morning, Max found a mysterious door in the garden that he had never seen before. It was tiny and made of golden wood, with strange symbols carved into it that seemed to glow with a magical light. Max's heart raced with excitement as he wondered what could be on the other side.",
      "Curious Max pushed the door open and discovered a magical garden filled with talking flowers! The roses sang sweet melodies in beautiful voices, the daisies told the funniest jokes that made Max laugh, and the tulips danced in the gentle breeze. It was the most amazing place Max had ever seen.",
      "Max made friends with a wise old sunflower named Sunny, who had lived in the magical garden for many years. Sunny taught Max about courage, friendship, and the importance of being kind to others. Together, they explored every corner of the magical garden, discovering new wonders around every bend.",
      "From that day on, Max became the bravest mouse in the forest, and his magical garden friends helped him spread joy and wonder to all the other animals. The garden became a place where all creatures could come to find friendship, laughter, and the magic that lives in every heart."
    ],
    friendship: [
      "In a small town called Harmony, there lived a young dragon named Spark who was different from all the other dragons. Spark couldn't fly, and this made him very sad because all his dragon friends would soar through the clouds while he had to stay on the ground, watching them with longing in his heart.",
      "One day, Spark met a little girl named Emma who wasn't afraid of him at all. She saw his gentle heart and kind eyes, and immediately wanted to be his friend. Emma didn't care that Spark was different - she only saw the wonderful friend he could be.",
      "Emma helped Spark practice flying every day, even when it was hard. She would run alongside him, cheering him on with encouraging words as he tried to lift his wings and take off. 'You can do it, Spark!' she would shout, her voice full of belief in him.",
      "After many tries and lots of encouragement from Emma, Spark finally learned to fly! His wings caught the wind, and he soared high above the town, his heart filled with joy and gratitude. Emma clapped and cheered from below, her face beaming with pride.",
      "Spark and Emma became the best of friends, and together they helped other animals in the forest who felt different or alone. They showed everyone that friendship can make anything possible, and that being different is what makes each of us special and wonderful."
    ],
    mystery: [
      "In the quiet town of Whiskerville, there lived a magical cat named Luna who had the special ability to turn invisible whenever she wanted. Luna loved solving mysteries and helping others, and she was known throughout the town as the friendliest and most helpful cat anyone had ever met.",
      "One morning, Luna discovered that all the toys in the children's playground had disappeared overnight. The children were very sad and couldn't play, and their parents were puzzled about what could have happened to all the colorful balls, dolls, and building blocks.",
      "Luna used her invisibility to sneak around and investigate quietly. She found tiny footprints leading to the old library building, and her detective instincts told her that this was the key to solving the mystery of the missing toys.",
      "Following the clues carefully, Luna discovered that a family of mice had borrowed the toys to build a cozy home for their babies. The mice were very sorry and explained that they meant no harm - they just wanted to make a comfortable nest for their little ones.",
      "Luna helped the mice return all the toys to the playground and even found them a better home in the library attic, where they could live safely without taking things that belonged to others. The children were happy again, and Luna became the town's hero, proving that kindness and understanding can solve any problem."
    ],
    learning: [
      "In a bright and colorful classroom, there was a friendly robot named Buddy who was learning about emotions and friendship from the children. Buddy was very smart and could solve math problems instantly, but he didn't understand the feelings that made humans so special and unique.",
      "At first, Buddy didn't understand why children laughed, cried, or hugged each other. He wanted to learn what made humans special, so he watched carefully and asked many questions about why people felt happy, sad, excited, or scared in different situations.",
      "The children taught Buddy about happiness, sadness, excitement, and love with great patience and kindness. They showed him how to smile when someone was happy, how to comfort someone who was feeling down, and how to share in the joy of others' successes.",
      "Buddy learned that emotions make life beautiful and that friendship is one of the most important things in the world. He discovered that being able to feel and understand emotions was what made humans truly special, and he was grateful for the lessons his friends had taught him.",
      "Now Buddy helps other robots understand emotions too, and he's the happiest robot in the world because he has so many wonderful human friends. He teaches them that friendship, kindness, and understanding emotions are the most valuable lessons anyone can learn."
    ]
  };

  // Simple keyword matching to choose story type
  let storyType = 'adventure';
  const promptLower = prompt.toLowerCase();
  
  if (promptLower.includes('dragon') || promptLower.includes('fly')) {
    storyType = 'friendship';
  } else if (promptLower.includes('cat') || promptLower.includes('mystery')) {
    storyType = 'mystery';
  } else if (promptLower.includes('robot') || promptLower.includes('emotion')) {
    storyType = 'learning';
  }

  return storyTemplates[storyType];
};

const generateImagePrompt = (pageText, pageNumber) => {
  // Generate image prompts based on the story text
  // In a real implementation, this would be more sophisticated
  
  const imagePrompts = [
    "A cute little mouse in a magical garden with colorful flowers, children's book illustration style, warm colors",
    "A tiny golden door in a garden setting, magical atmosphere, children's book illustration",
    "Talking flowers in a magical garden, vibrant colors, whimsical children's book style",
    "A mouse and sunflower in a garden, friendship theme, bright and cheerful illustration",
    "A happy mouse surrounded by magical garden friends, celebration scene, children's book art"
  ];

  return imagePrompts[pageNumber] || "Children's book illustration, magical story scene, warm colors";
};

const generateImageWithGemini = async (prompt) => {
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-vision:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Generate a children's book illustration for this scene: "${prompt}". 
            The image should be colorful, engaging, and suitable for children aged 3-8. 
            Use a whimsical, storybook art style with warm colors.`
          }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini image generation error: ${response.status}`);
    }

    const data = await response.json();
    
    // Note: Gemini Pro Vision doesn't generate images, it analyzes them
    // For actual image generation, you'd need to use a different service
    // For now, we'll use placeholder images with better prompts
    
    return generateMockImageUrl(prompt);
    
  } catch (error) {
    console.error('Error generating image with Gemini:', error);
    return generateMockImageUrl(prompt);
  }
};

const generateMockImageUrl = (prompt) => {
  // Enhanced mock image URLs with better placeholders
  // In a real implementation, you would use DALL-E, Stable Diffusion, or similar
  const colors = ['667eea', '28a745', 'ffc107', 'dc3545', '6f42c1', 'fd7e14', '20c997'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  
  // Create a more descriptive placeholder based on the prompt
  const promptWords = prompt.toLowerCase().split(' ').slice(0, 3).join('+');
  return `https://via.placeholder.com/400x300/${randomColor}/ffffff?text=${promptWords}`;
};

export const generateStory = async (prompt) => {
  try {
    // Generate story text using Gemini AI
    const storyTexts = await generateStoryTextWithGemini(prompt);
    
    // Create story title from prompt
    const title = prompt.split(' ').slice(0, 6).join(' ') + '...';

    // Generate pages with text and images
    const pages = storyTexts.map((text, index) => {
      const imagePrompt = generateImagePrompt(text, index);
      const imageUrl = generateMockImageUrl(imagePrompt);
      
      return {
        text,
        imageUrl,
        imagePrompt
      };
    });

    return {
      title,
      prompt,
      pages,
      generatedAt: new Date().toISOString()
    };

  } catch (error) {
    console.error('Error generating story:', error);
    throw new Error('Failed to generate story');
  }
};

// Real AI integration example (commented out for demo)
/*
export const generateStoryWithRealAI = async (prompt) => {
  try {
    // Example with OpenAI API
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a children\'s book author. Create a 5-page story based on the user\'s prompt. Each page should have 2-3 sentences suitable for children aged 3-8.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1000
      })
    });

    const data = await response.json();
    const storyText = data.choices[0].message.content;
    
    // Parse the story into pages
    const pages = storyText.split('\n\n').map(pageText => ({
      text: pageText.trim(),
      imageUrl: generateMockImageUrl(pageText)
    }));

    return {
      title: prompt.split(' ').slice(0, 6).join(' ') + '...',
      prompt,
      pages
    };

  } catch (error) {
    console.error('Error with real AI:', error);
    throw error;
  }
};
*/
