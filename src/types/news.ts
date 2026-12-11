export type NewsChannel =
  | "detikNews"
  | "detikFinance"
  | "detikHot"
  | "detikInet"
  | "detikSport"
  | "detikOto"
  | "detikTravel"
  | "detikFood"
  | "detikHealth"
  | "Wolipop"
  | "20Detik"
  | "detikX";

export type ArticleBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "heading";
      id: string;
      text: string;
    }
  | {
      type: "quote";
      text: string;
      source?: string;
    }
  | {
      type: "read_also";
      title: string;
      slug: string;
    }
  | {
      type: "image";
      src: string;
      alt: string;
      caption: string;
    }
  | {
      type: "video_embed";
      title: string;
      duration: string;
      thumbnail: string;
    };

export interface ArticleComment {
  id: string;
  author: string;
  avatarInitials: string;
  timeAgo: string;
  content: string;
  likes: number;
  replies: number;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  summary: string;
  channel: NewsChannel;
  category: string;
  publishedAt: string;
  relativeTime: string;
  author: string;
  editorInitials: string;
  image: string;
  imageCaption: string;
  isHeadline?: boolean;
  isFeatured?: boolean;
  isPopular?: boolean;
  popularRank?: number;
  isEditorChoice?: boolean;
  mediaType?: "article" | "video" | "photo" | "infographic";
  duration?: string;
  photoCount?: number;
  likesCount: number;
  commentsCount: number;
  tags: string[];
  relatedSlugs: string[];
  tableOfContents: { id: string; label: string }[];
  content: ArticleBlock[];
  comments: ArticleComment[];
}

export type ArticleCardItem = Pick<
  NewsArticle,
  | "id"
  | "slug"
  | "title"
  | "summary"
  | "channel"
  | "category"
  | "relativeTime"
  | "image"
  | "mediaType"
  | "duration"
  | "photoCount"
  | "popularRank"
>;

export interface StoryClip {
  id: string;
  title: string;
  channel: NewsChannel;
  image: string;
  slug: string;
}

export interface LivestreamSchedule {
  id: string;
  time: string;
  title: string;
  isActive?: boolean;
}

export interface ProKontraTopic {
  id: string;
  question: string;
  proPercentage: number;
  kontraPercentage: number;
  totalVotes: number;
  slug: string;
}

export interface SidebarChannelWidget {
  id: string;
  title: string;
  badge?: string;
  accent: "blue" | "orange" | "red" | "green";
  items: {
    slug: string;
    title: string;
    channel: string;
    relativeTime: string;
    image: string;
  }[];
}

export interface NewsDataset {
  navChannels: { label: string; href: string; isDropdown?: boolean }[];
  subNavItems: { label: string; href: string; hasDot?: boolean }[];
  popularTags: string[];
  storyClips: StoryClip[];
  livestream: {
    label: string;
    title: string;
    thumbnail: string;
    schedules: LivestreamSchedule[];
  };
  proKontra: ProKontraTopic;
  sidebarWidgets: SidebarChannelWidget[];
  articles: NewsArticle[];
}
