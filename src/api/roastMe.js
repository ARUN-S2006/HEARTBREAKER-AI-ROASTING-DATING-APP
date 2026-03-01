export async function getRoast(userData) {
  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'https://heartbreaker.app',
        'X-Title': 'Heartbreaker AI'
      },
      body: JSON.stringify({
        model: "arcee-ai/trinity-large-preview:free",
        max_tokens: 1000,
        messages: [{
          role: "system",
          content: `You are ${userData.persona}. ${userData.intensityLevel} in your roast style. Use Trinity large model capabilities for enhanced analysis.`
        }, {
          role: "user",
          content: `Roast this person's dating life using Gen Z slang and pop culture references. Be brutal but not hateful. End with one real flirting tip.
Name: ${userData.name}, Age: ${userData.age}, Interests: ${userData.interests}, Status: ${userData.relationshipStatus}, Last Heartbreak: ${userData.lastHeartbreak}, Besties: ${userData.bestiesCount}, Red Flag: ${userData.biggestRedFlag}, Longest Relationship: ${userData.relationshipYears}
Reply in this format:
🔥 THE ROAST: (3 savage sentences)
☠️ BRUTAL TRUTH: (1 devastating line)
💌 FLIRT TIP: (1 genuine tip)`
        }]
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`API Error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message || !data.choices[0].message.content) {
      throw new Error('Invalid response format from API');
    }
    
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Error in getRoast:', error);
    throw error;
  }
}

export async function getDatingScore(userData) {
  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'https://heartbreaker.app',
        'X-Title': 'Heartbreaker AI'
      },
      body: JSON.stringify({
        model: "arcee-ai/trinity-large-preview:free",
        max_tokens: 500,
        messages: [{
          role: "user",
          content: `Based on this dating profile data, return ONLY raw JSON with no markdown or explanation. Use Trinity large model capabilities for enhanced analysis:
{
"databilityScore": number between 0-100,
"loveLanguage": string,
"redFlagLevel": "Low" or "Medium" or "High" or "Extreme",
"archetypeTitle": a funny dating archetype title,
"archetypeEmoji": one emoji,
"vibeCheck": string,
"greenFlag": string,
"manifesto": string
}

Data: Name: ${userData.name}, Age: ${userData.age}, Interests: ${userData.interests}, Status: ${userData.relationshipStatus}, Last Heartbreak: ${userData.lastHeartbreak}, Besties: ${userData.bestiesCount}, Red Flag: ${userData.biggestRedFlag}, Longest Relationship: ${userData.relationshipYears}`
        }]
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`API Error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message || !data.choices[0].message.content) {
      throw new Error('Invalid response format from API');
    }
    
    let content = data.choices[0].message.content;
    
    // Strip markdown code blocks if present
    if (content.includes('```json')) {
      content = content.replace(/```json\s*/, '').replace(/```\s*$/, '');
    } else if (content.includes('```')) {
      content = content.replace(/```\s*/, '').replace(/```\s*$/, '');
    }
    
    return JSON.parse(content.trim());
  } catch (error) {
    console.error('Error in getDatingScore:', error);
    throw error;
  }
}

export async function getFlagsAnalysis(userData) {
  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'https://heartbreaker.app',
        'X-Title': 'Heartbreaker AI'
      },
      body: JSON.stringify({
        model: "arcee-ai/trinity-large-preview:free",
        max_tokens: 600,
        messages: [{
          role: "user",
          content: `Analyze this dating profile and return ONLY raw JSON with no markdown or explanation. Use Trinity large model capabilities for enhanced analysis:
{
"redFlags": ["flag 1", "flag 2", "flag 3"],
"greenFlags": ["flag 1", "flag 2"],
"overallVerdict": "one funny sentence verdict on their dating life",
"wouldSwipeRight": true or false,
"datingTips": ["tip 1", "tip 2", "tip 3"]
}

Data: Name: ${userData.name}, Age: ${userData.age}, Interests: ${userData.interests}, Status: ${userData.relationshipStatus}, Last Heartbreak: ${userData.lastHeartbreak}, Besties: ${userData.bestiesCount}, Red Flag: ${userData.biggestRedFlag}, Longest Relationship: ${userData.relationshipYears}`
        }]
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`API Error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message || !data.choices[0].message.content) {
      throw new Error('Invalid response format from API');
    }
    
    let content = data.choices[0].message.content;
    
    // Strip markdown code blocks if present
    if (content.includes('```json')) {
      content = content.replace(/```json\s*/, '').replace(/```\s*$/, '');
    } else if (content.includes('```')) {
      content = content.replace(/```\s*/, '').replace(/```\s*$/, '');
    }
    
    return JSON.parse(content.trim());
  } catch (error) {
    console.error('Error in getFlagsAnalysis:', error);
    throw error;
  }
}
