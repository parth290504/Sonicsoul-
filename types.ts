
export interface Song {
  id: string;
  title: string;
  artist: string;
}

export interface PersonalityReport {
  corePersonality: string;
  ideology: string;
  likesDislikes: {
    likes: string[];
    dislikes: string[];
  };
  traits: string[];
  insecurities: string;
  activitiesAndSituations: string[];
  locationsToExplore: string[];
  avoidedSituations: string[];
  recommendations: {
    title: string;
    artist: string;
  }[];
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
