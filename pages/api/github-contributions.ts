import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { username } = req.query;

  if (!username || typeof username !== 'string') {
    return res.status(400).json({ message: 'Username is required' });
  }

  try {
    // Option 1: Using GitHub's GraphQL API (requires personal access token)
    const GITHUB_TOKEN = process.env.GITHUB_TOKEN; // Add this to your .env.local file
    
    if (!GITHUB_TOKEN) {
      return res.status(500).json({ message: 'GitHub token not configured' });
    }

    const query = `
      query($username: String!) {
        user(login: $username) {
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  contributionCount
                  date
                }
              }
            }
          }
        }
      }
    `;

    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GITHUB_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables: { username },
      }),
    });

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.errors) {
      throw new Error(data.errors[0].message);
    }

    const contributionCalendar = data.data.user.contributionsCollection.contributionCalendar;
    
    // Transform the data into the format expected by your component
    const weeks = contributionCalendar.weeks.map((week: any) => 
      week.contributionDays.map((day: any) => day.contributionCount)
    );

    res.status(200).json({
      weeks,
      totalContributions: contributionCalendar.totalContributions,
    });

  } catch (error) {
    console.error('Error fetching GitHub contributions:', error);
    res.status(500).json({ 
      message: 'Failed to fetch GitHub contributions',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}
