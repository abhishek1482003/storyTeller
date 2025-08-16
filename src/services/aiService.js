// AI service for story generation - Server-side API calls
// All API keys are stored securely on the server

// Server-side story generation (secure)
const generateStoryTextWithServer = async (prompt) => {
  try {
    console.log('Generating story via server API...');
    
    const response = await fetch('/api/generate-story', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Server API error:', response.status, errorData);
      throw new Error(errorData.error || `Server error: ${response.status}`);
    }

    const data = await response.json();
    console.log('Story generated successfully:', data.pages.length, 'pages');
    return data.pages;

  } catch (error) {
    console.error('Error calling server API:', error);
    // Fallback to mock data if server fails
    return generateFallbackStory(prompt);
  }
};

// Server-side image generation (secure)
const generateImageWithServer = async (prompt) => {
  try {
    console.log('Generating image via server API:', prompt.substring(0, 50) + '...');
    
    const response = await fetch('/api/generate-image', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Image generation error:', response.status, errorData);
      
      if (response.status === 429) {
        throw new Error('Rate limit exceeded. Please try again in a moment.');
      } else if (response.status === 403) {
        throw new Error('Image generation service unavailable.');
      } else {
        throw new Error(errorData.error || 'Image generation failed');
      }
    }

    const data = await response.json();
    const imageUrl = `data:${data.mimeType || 'image/png'};base64,${data.base64Image}`;
    console.log('Image generated successfully');
    return imageUrl;

  } catch (error) {
    console.error('Error generating image:', error);
    // Fallback to placeholder image
    return generatePlaceholderImage(prompt);
  }
};

const generateFallbackStory = (prompt) => {
  // Fallback story templates if server API fails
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
  // Generate detailed image prompts based on the story text
  // Extract key elements from the text for better image generation
  
  const words = pageText.toLowerCase().split(' ');
  const characters = words.filter(word => 
    ['mouse', 'cat', 'dog', 'rabbit', 'fox', 'bear', 'dragon', 'robot', 'girl', 'boy', 'child', 'children'].includes(word)
  );
  const actions = words.filter(word => 
    ['jumping', 'running', 'flying', 'dancing', 'singing', 'playing', 'exploring', 'discovering', 'helping'].includes(word)
  );
  const settings = words.filter(word => 
    ['garden', 'forest', 'house', 'school', 'playground', 'library', 'magical', 'colorful', 'bright'].includes(word)
  );

  const character = characters[0] || 'friendly animal';
  const action = actions[0] || 'having fun';
  const setting = settings[0] || 'magical place';

  return `Children's book illustration: ${character} ${action} in a ${setting}. Watercolor style, soft edges, bright colors, simple background, age-appropriate for children 3-8, high contrast, clear characters, magical atmosphere`;
};

const generatePlaceholderImage = (prompt) => {
  // Enhanced placeholder images with better visual appeal
  const colors = ['667eea', '28a745', 'ffc107', 'dc3545', '6f42c1', 'fd7e14', '20c997'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  
  // Create a more descriptive placeholder based on the prompt
  const promptWords = prompt.toLowerCase().split(' ').slice(0, 3).join('+');
  return `https://via.placeholder.com/400x300/${randomColor}/ffffff?text=${promptWords}`;
};

// Main story generation function
export const generateStory = async (prompt) => {
  try {
    console.log('Starting story generation for prompt:', prompt);
    
    // Generate story text using server API
    const storyTexts = await generateStoryTextWithServer(prompt);
    
    // Create story title from prompt
    const title = prompt.split(' ').slice(0, 6).join(' ') + '...';

    // Generate pages with text and images
    const pages = [];
    
    for (let i = 0; i < storyTexts.length; i++) {
      const text = storyTexts[i];
      const imagePrompt = generateImagePrompt(text, i);
      
      // Generate image for each page
      const imageUrl = await generateImageWithServer(imagePrompt);
      
      pages.push({
        text,
        imageUrl,
        imagePrompt
      });
      
      console.log(`Generated page ${i + 1}/${storyTexts.length}`);
    }

    console.log('Story generation completed successfully');
    
    return {
      title,
      prompt,
      pages,
      generatedAt: new Date().toISOString()
    };

  } catch (error) {
    console.error('Error generating story:', error);
    throw new Error('Failed to generate story: ' + error.message);
  }
};

// Utility function to preload images for PDF generation
export const preloadImages = async (story) => {
  const imagePromises = story.pages.map((page, index) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        console.log(`Image ${index + 1} loaded successfully`);
        resolve(img);
      };
      img.onerror = () => {
        console.warn(`Failed to load image ${index + 1}, using placeholder`);
        resolve(null);
      };
      img.src = page.imageUrl;
    });
  });

  try {
    await Promise.all(imagePromises);
    console.log('All images preloaded successfully');
    return true;
  } catch (error) {
    console.error('Error preloading images:', error);
    return false;
  }
};
