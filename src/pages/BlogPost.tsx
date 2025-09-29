import React, { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useParams, Link, Navigate } from "react-router-dom";
import { fadeUp, stagger } from "@/lib/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/purvaj/Header";
import Footer from "@/components/purvaj/Footer";
import { 
  Clock, 
  Calendar, 
  User, 
  ArrowLeft, 
  Share2, 
  Bookmark, 
  Facebook, 
  Twitter, 
  Linkedin,
  Heart,
  MessageCircle,
  Eye,
  ChevronRight,
  Home,
  Quote,
  ArrowRight
} from "lucide-react";
import b1 from "@/assets/blog-1.jpg";
import b2 from "@/assets/blog-2.jpg";
import b3 from "@/assets/blog-3.jpg";
import b4 from "@/assets/blog-4.jpg";

// Blog post data with full content
const blogPosts = [
  {
    id: 1,
    title: "What If You Could Talk to Your Grandparents Again?",
    excerpt: "Capture their stories, immortalize their wisdom, and pass on their legacy—so their voices live on forever through advanced AI technology and digital preservation.",
    subtitle: "Advanced AI technology is revolutionizing how we preserve and interact with family memories, making impossible conversations possible again.",
    category: "family-heritage",
    categoryLabel: "Family Heritage",
    image: b1,
    author: "Purvaj Team",
    date: "2024-01-15",
    readTime: "8 min read",
    views: 1250,
    likes: 89,
    comments: 23,
    content: `
      <p>In the quiet moments between sleep and waking, when the world is still and your thoughts drift to those who came before you, have you ever wished you could have one more conversation with your grandparents?</p>

      <p>Their voices, once so familiar, now exist only in the echoes of memory. The stories they told, the wisdom they shared, the laughter that filled family gatherings—all of it lives in fragments, scattered across the minds of those who loved them.</p>

      <h2>The Weight of Unasked Questions</h2>

      <p>We all carry the weight of questions we never asked. What was their childhood really like? How did they meet? What dreams did they harbor that they never spoke about? What would they think of the world today, of the choices we've made, of the paths we've taken?</p>

      <p>The truth is, when our elders pass away, we don't just lose people—we lose entire universes of experience, knowledge, and wisdom. We lose living libraries, walking histories, repositories of family lore that can never be replaced.</p>

      <h2>Technology Meets Heart</h2>

      <p>But what if technology could bridge the gap between past and present? What if artificial intelligence could help us not just preserve their stories, but actually interact with their memories, their wisdom, their very essence?</p>

      <p>This isn't science fiction—it's the future of family heritage preservation, and it's happening now.</p>

      <h3>Digital Resurrection of Memory</h3>

      <p>Through advanced AI technology, we can now:</p>
      <ul>
        <li>Digitize and enhance old audio recordings</li>
        <li>Create interactive experiences with preserved memories</li>
        <li>Generate conversations based on documented stories and beliefs</li>
        <li>Preserve speech patterns, mannerisms, and personality traits</li>
      </ul>

      <p>Imagine sitting down with an AI recreation of your grandmother, asking her about her favorite recipes, her childhood memories, or her advice for navigating life's challenges. The technology exists to make this possible.</p>

      <h2>Starting Your Family's Digital Legacy</h2>

      <p>While we develop the technology to bring voices back to life, there's work you can do today to ensure your family's stories are never truly lost:</p>

      <h3>1. Record Everything</h3>
      <p>Use your smartphone to capture conversations, stories, even mundane daily interactions. These seemingly ordinary moments often contain extraordinary wisdom.</p>

      <h3>2. Ask the Important Questions</h3>
      <p>Don't wait for the "right moment." Ask about their childhood, their dreams, their regrets, their proudest moments. Every question is a treasure waiting to be uncovered.</p>

      <h3>3. Document Their Wisdom</h3>
      <p>Write down their sayings, their advice, their unique perspective on life. These insights will become priceless family heirlooms.</p>

      <h2>A Future Where No Voice Is Ever Truly Lost</h2>

      <p>We're building a world where death doesn't mean goodbye—where the voices of our loved ones can continue to offer comfort, guidance, and love long after they're gone. Where children can meet their great-great-grandparents through AI, learning from their experiences and carrying forward their wisdom.</p>

      <p>This is more than technology—it's about honoring the sacred bond between generations, ensuring that no story goes untold, no wisdom goes unshared, and no voice goes unheard.</p>

      <p>Your grandparents' stories are waiting. Their wisdom is calling. All you have to do is listen—and help us preserve their voices forever.</p>
    `
  },
  {
    id: 2,
    title: "Reconnect with Lost Family History",
    excerpt: "Forgotten names, sacred places, and cherished customs—rediscovered through ancient records, genealogical research, and cutting-edge AI technology.",
    subtitle: "AI-powered research tools are helping families uncover lost histories and reconnect with forgotten branches of their family tree.",
    category: "technology-ai",
    categoryLabel: "Technology & AI",
    image: b2,
    author: "Dr. Sarah Chen",
    date: "2024-01-12",
    readTime: "6 min read",
    views: 890,
    likes: 64,
    comments: 18,
    content: `
      <p>In dusty archives and forgotten databases around the world, millions of records hold the keys to unlocking family mysteries that have puzzled generations. Names that were lost to time, places that exist only in whispered stories, and customs that disappeared with the elders who practiced them.</p>

      <p>Today, artificial intelligence is revolutionizing how we discover and reconnect with our lost family history, turning what once required decades of research into journeys of discovery that can unfold in weeks.</p>

      <h2>The Challenge of Fragmented Records</h2>

      <p>Traditional genealogical research has always been like solving a puzzle with most of the pieces missing. Records are scattered across different countries, languages, and time periods. Many were handwritten in scripts that are difficult to decipher, or stored in formats that are deteriorating with time.</p>

      <p>But now, machine learning algorithms can:</p>
      <ul>
        <li>Digitize and transcribe handwritten documents automatically</li>
        <li>Cross-reference records across multiple databases instantly</li>
        <li>Identify patterns and connections that human researchers might miss</li>
        <li>Translate historical documents from multiple languages</li>
      </ul>

      <h2>AI-Powered Discovery Tools</h2>

      <h3>Optical Character Recognition (OCR)</h3>
      <p>Advanced OCR technology can now read historical handwriting with remarkable accuracy, making millions of previously inaccessible documents searchable and discoverable.</p>

      <h3>Pattern Recognition</h3>
      <p>AI can identify naming patterns, migration routes, and family connections across vast datasets, revealing relationships that would take human researchers years to uncover.</p>

      <h3>Predictive Analysis</h3>
      <p>By analyzing historical patterns and data, AI can suggest where to look for missing records and predict likely family connections based on geographical, temporal, and social factors.</p>

      <h2>Real Stories of Rediscovery</h2>

      <p>Last year, our AI helped the Patel family trace their roots back to a small village in Gujarat that had been lost to family memory for over 150 years. Through cross-referencing ship manifests, census records, and village documents, we not only found the village but also living relatives who had preserved family traditions thought to be lost forever.</p>

      <p>Another family discovered that their ancestor, whom they believed was a simple farmer, was actually a renowned scholar whose manuscripts were housed in a university library thousands of miles away.</p>

      <h2>Preserving What We Find</h2>

      <p>Discovery is just the beginning. Once we uncover these lost pieces of family history, the real work begins—preserving them for future generations in ways that make them accessible, meaningful, and alive.</p>

      <p>Through digital preservation techniques, we can ensure that these rediscovered treasures don't get lost again, creating interactive family archives that tell the complete story of where you came from.</p>

      <h2>The Future of Family Discovery</h2>

      <p>We're moving toward a future where every family will have access to their complete history, where AI will continuously discover new connections and records, and where the story of your ancestors will be as detailed and vivid as the story of your own life.</p>

      <p>The names, places, and customs that were lost don't have to stay lost. With the power of AI and the dedication of those who remember, we can bring them home.</p>
    `
  },
  {
    id: 3,
    title: "The Traditions We Stopped Upholding—and What It's Costing Us",
    excerpt: "Revive ancestral prayers and meaningful customs to reconnect generations and preserve the wisdom that once guided our ancestors.",
    subtitle: "Examining the psychological and cultural cost of abandoned family traditions and how reviving them can strengthen family bonds.",
    category: "rituals-traditions",
    categoryLabel: "Rituals & Traditions",
    image: b3,
    author: "Ravi Sharma",
    date: "2024-01-10",
    readTime: "7 min read",
    views: 2100,
    likes: 156,
    comments: 42,
    content: `
      <p>There was a time when families gathered not just for holidays, but for daily rituals that bound generations together. Morning prayers that everyone knew by heart, evening stories that passed down wisdom, seasonal celebrations that marked the rhythm of life itself.</p>

      <p>Today, many of these traditions have faded into memory, dismissed as outdated in our modern world. But what have we lost in letting them go? And what would it mean to bring them back?</p>

      <h2>The Invisible Thread</h2>

      <p>Traditions are more than customs—they're the invisible thread that weaves families together across time. They provide:</p>

      <ul>
        <li><strong>Identity and Belonging:</strong> Knowing where you come from and what your family stands for</li>
        <li><strong>Continuity and Stability:</strong> Anchoring points in an ever-changing world</li>
        <li><strong>Wisdom Transfer:</strong> Practical and spiritual knowledge passed down through generations</li>
        <li><strong>Community Connection:</strong> Links to broader cultural and religious communities</li>
      </ul>

      <h2>What We've Lost</h2>

      <h3>Daily Rituals</h3>
      <p>The morning prayers that started each day with gratitude and intention. The evening gatherings where families shared not just meals, but stories, concerns, and dreams. The bedtime rituals that created safety and connection.</p>

      <h3>Seasonal Celebrations</h3>
      <p>Festivals that marked the changing seasons, honoring the cycles of nature and life. Harvest celebrations that connected families to the earth and its gifts. New year observances that provided natural times for reflection and renewal.</p>

      <h3>Life Transition Ceremonies</h3>
      <p>Coming-of-age rituals that helped young people understand their place in the family and community. Wedding customs that honored not just the couple, but the joining of families and traditions. Funeral rites that provided meaning and comfort in times of loss.</p>

      <h2>The Cost of Forgetting</h2>

      <p>When traditions disappear, we don't just lose customs—we lose connection. Studies show that families who maintain traditions have:</p>

      <ul>
        <li>Stronger emotional bonds between generations</li>
        <li>Better mental health outcomes</li>
        <li>Greater resilience during difficult times</li>
        <li>Clearer sense of identity and purpose</li>
      </ul>

      <p>Children who grow up without traditions often report feeling unmoored, uncertain of their place in the family story or their connection to something larger than themselves.</p>

      <h2>Reviving What Matters</h2>

      <h3>Start Small</h3>
      <p>You don't need to revive every tradition at once. Choose one meaningful practice and begin there. Perhaps it's a weekly family dinner where everyone shares gratitude, or a monthly storytelling session where elders share family history.</p>

      <h3>Adapt for Modern Life</h3>
      <p>Traditions don't have to be followed exactly as they were centuries ago. Adapt them for your current reality while preserving their essential meaning. A traditional morning prayer might become a family meditation practice, or seasonal festivals might be celebrated with new foods but ancient intentions.</p>

      <h3>Create New Traditions</h3>
      <p>Sometimes the most meaningful traditions are the ones you create yourself, drawing on the wisdom of your ancestors while addressing the needs of your current family.</p>

      <h2>The Ripple Effect</h2>

      <p>When you revive family traditions, you're not just changing your immediate family—you're contributing to the preservation of cultural wisdom for future generations. Your children will carry these practices forward, adapting them for their own families, creating an unbroken chain of connection and meaning.</p>

      <div class="resources-box">
        <h2>Resources for Revival</h2>
        
        <p>If you're unsure about your family's traditions, start by asking older relatives about the practices they remember from their childhood. Research your cultural and religious heritage to understand the deeper meanings behind various customs. Consider working with cultural organizations or religious communities to learn traditional practices.</p>

        <p>The traditions we stopped upholding are not gone forever—they're waiting for us to remember their value and bring them back to life. In a world that often feels fragmented and fast-paced, these ancient practices offer something precious: the reminder that we are part of something larger, older, and more meaningful than ourselves.</p>

        <p>The question isn't whether these traditions are relevant to modern life. The question is: what kind of legacy do we want to leave for the generations that come after us?</p>
      </div>
    `
  },
  {
    id: 4,
    title: "Before the Photos Fade. Before the Voices Go Silent",
    excerpt: "Preserve voices, memories, and legacies—so your family's essence endures forever through comprehensive digital archiving and storytelling.",
    subtitle: "The urgent need to digitally preserve family memories before they're lost forever, and practical steps to start today.",
    category: "community-voices",
    categoryLabel: "Community Voices",
    image: b4,
    author: "Maya Patel",
    date: "2024-01-08",
    readTime: "5 min read",
    views: 1520,
    likes: 98,
    comments: 31,
    content: `
      <p>In the corner of my grandmother's bedroom, there's a shoebox filled with photographs. Some are crisp black and white portraits from the 1940s, others are faded color snapshots from the 70s and 80s. Each one tells a story, but as the years pass, there are fewer and fewer people left who remember what those stories are.</p>

      <p>The photos are fading. The voices that could explain them are going silent. And with each passing day, we lose another piece of our family's irreplaceable history.</p>

      <h2>The Urgency of Now</h2>

      <p>Every day, families around the world face the same reality: time doesn't wait for us to be ready to preserve our memories. The stories our elders carry, the photographs tucked away in closets, the home videos stored on obsolete formats—they're all at risk.</p>

      <h3>Physical Deterioration</h3>
      <p>Photographs fade, especially when exposed to light, heat, and humidity. Film degrades. Magnetic tapes lose their magnetic charge. Digital files stored on old computers become inaccessible as technology evolves.</p>

      <h3>Memory Loss</h3>
      <p>Even more fragile than the physical artifacts are the memories themselves. The stories behind the photos, the context that makes them meaningful, the family jokes and traditions that give them life—all of this exists only in the minds of those who lived it.</p>

      <h2>A Race Against Time</h2>

      <p>I learned this lesson the hard way when my grandfather passed away suddenly last year. He was our family's historian, the keeper of stories that went back four generations. We always assumed we'd have more time to sit down with him and record those stories properly.</p>

      <p>We were wrong.</p>

      <p>Now, as I look through his belongings, I find photographs of people whose names we can only guess at, documents in his handwriting that reference events we don't understand, and mementos from experiences that died with him.</p>

      <h2>The Digital Solution</h2>

      <p>But there's hope. Today's technology offers unprecedented opportunities to preserve not just the artifacts of our family history, but the context, the stories, and even the voices that give them meaning.</p>

      <h3>Comprehensive Digitization</h3>
      <p>Professional scanning can capture photographs and documents in high resolution, preserving details that might be lost to the naked eye. Digital copies don't fade, don't tear, and can be shared instantly with family members around the world.</p>

      <h3>Video Storytelling</h3>
      <p>Recording video interviews with family elders captures not just their words, but their expressions, their mannerisms, the way they laugh when they remember something funny. These recordings become treasured family heirlooms.</p>

      <h3>Interactive Archives</h3>
      <p>Modern technology allows us to create interactive family archives where photos, videos, documents, and stories are all linked together, creating a rich, searchable database of family history.</p>

      <h2>Starting Today</h2>

      <p>The good news is that you don't need expensive equipment or technical expertise to begin preserving your family's legacy. Here's how to start:</p>

      <ul>
        <li><strong>Use Your Smartphone:</strong> Record conversations, take photos of old pictures, document family gatherings</li>
        <li><strong>Ask Questions:</strong> Interview older relatives about their memories, childhood, family stories</li>
        <li><strong>Gather Materials:</strong> Collect photos, documents, letters, and other family artifacts</li>
        <li><strong>Create Backups:</strong> Store digital files in multiple locations, including cloud storage</li>
      </ul>

      <h2>The Legacy We Leave</h2>

      <p>The choices we make today about preserving our family's history will determine what future generations know about where they came from. Every photo we save, every story we record, every memory we preserve is a gift to the descendants we may never meet but who will carry our blood and our legacy forward.</p>

      <p>The photos are fading. The voices are going silent. But they don't have to disappear. With intention, effort, and the right tools, we can ensure that the essence of our families—their love, their wisdom, their stories—endures forever.</p>

      <p>The time to act is now. Not tomorrow, not next year, but today. Because every day we wait is another day closer to losing something irreplaceable.</p>

      <p>Your family's legacy is calling. Will you answer?</p>
    `
  }
];

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showFloatingShare, setShowFloatingShare] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Show floating share bar when scrolling
  React.useEffect(() => {
    const handleScroll = () => {
      setShowFloatingShare(window.scrollY > 400);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const post = blogPosts.find(p => p.id === parseInt(id || "1"));
  if (!post) return <Navigate to="/not-found" replace />;

  const relatedPosts = blogPosts.filter(p => p.id !== post.id).slice(0, 3);

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = post.title;
    
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      twitter: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`
    };
    
    window.open(shareUrls[platform as keyof typeof shareUrls], '_blank', 'width=600,height=400');
  };

  const PullQuote = ({ children, author }: { children: React.ReactNode; author?: string }) => (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="my-12 relative"
    >
      <div className="bg-gradient-to-r from-primary/5 via-primary/10 to-transparent p-8 rounded-xl border-l-4 border-primary relative overflow-hidden">
        <Quote className="absolute top-4 left-4 w-8 h-8 text-primary/30" />
        <blockquote className="font-serif text-xl text-foreground/90 leading-relaxed pl-8">
          {children}
        </blockquote>
        {author && (
          <cite className="block mt-4 text-sm font-medium text-muted-foreground not-italic">
            — {author}
          </cite>
        )}
      </div>
    </motion.div>
  );

  const InlineCTA = ({ text, href }: { text: string; href: string }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="my-8 p-6 bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-lg"
    >
      <div className="flex items-center justify-between">
        <p className="text-foreground font-medium">{text}</p>
        <Button asChild variant="default" size="sm">
          <Link to={href}>
            Discover More
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </Button>
      </div>
    </motion.div>
  );

  const FloatingShareBar = () => (
    <motion.div
      initial={{ opacity: 0, x: -100 }}
      animate={{ 
        opacity: showFloatingShare ? 1 : 0, 
        x: showFloatingShare ? 0 : -100 
      }}
      transition={{ duration: 0.3 }}
      className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:block"
    >
      <div className="flex flex-col gap-3 bg-background/80 backdrop-blur-md border border-border/50 rounded-lg p-3 shadow-lg">
        <button
          onClick={() => handleShare('facebook')}
          className="p-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          aria-label="Share on Facebook"
        >
          <Facebook className="w-4 h-4" />
        </button>
        <button
          onClick={() => handleShare('twitter')}
          className="p-2 rounded-md bg-sky-500 text-white hover:bg-sky-600 transition-colors"
          aria-label="Share on Twitter"
        >
          <Twitter className="w-4 h-4" />
        </button>
        <button
          onClick={() => handleShare('linkedin')}
          className="p-2 rounded-md bg-blue-700 text-white hover:bg-blue-800 transition-colors"
          aria-label="Share on LinkedIn"
        >
          <Linkedin className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );

  // Process content with enhanced styling
  const processContent = (content: string) => {
    return content
      .replace(/<h2>/g, '<h2 class="text-2xl md:text-3xl font-serif font-bold text-foreground mb-6 mt-12 relative after:content-[\'\'] after:absolute after:bottom-0 after:left-0 after:w-16 after:h-1 after:bg-primary after:rounded-full">')
      .replace(/<h3>/g, '<h3 class="text-xl md:text-2xl font-serif font-semibold text-foreground mb-4 mt-8">')
      .replace(/<p>/g, '<p class="text-lg leading-relaxed text-foreground/90 mb-6">')
      .replace(/<ul>/g, '<ul class="list-disc list-inside space-y-3 mb-6 text-lg text-foreground/90">')
      .replace(/<li>/g, '<li class="leading-relaxed">')
      .replace(/<blockquote>/g, '<blockquote class="hidden">') // Hide default blockquotes as we'll add custom ones
      .replace(/<\/blockquote>/g, '</blockquote>')
      .replace(/<div class="resources-box">/g, '<div class="mt-16 p-8 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20 rounded-xl relative overflow-hidden"><div class="absolute top-0 left-0 w-2 h-full bg-primary"></div><div class="relative">');
  };

  return (
    <>
      <Header />
      <FloatingShareBar />
      
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50"
        style={{ scaleX }}
      />

      <main className="min-h-screen bg-background">
        {/* Breadcrumb */}
        <div className="bg-muted/30 border-b pt-28">
          <div className="container mx-auto px-6 py-4">
            <nav className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1">
                <Home className="w-4 h-4" />
                Home
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link to="/blog" className="hover:text-primary transition-colors">
                Blog
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground font-medium line-clamp-1">{post.title}</span>
            </nav>
          </div>
        </div>

        {/* Back Navigation */}
        <div className="max-w-4xl mx-auto px-6 py-8">
          <Link 
            to="/blog"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Blog
          </Link>
        </div>

        {/* Hero Section */}
        <motion.div 
          className="max-w-4xl mx-auto px-6"
          variants={stagger}
          initial="initial"
          animate="animate"
        >
          <motion.div variants={fadeUp} className="mb-8">
            <Badge className="mb-6 bg-primary text-primary-foreground hover:bg-primary/80">
              {post.categoryLabel}
            </Badge>
            <h1 className="font-serif text-3xl md:text-5xl text-foreground leading-tight mb-6">
              {post.title}
            </h1>
            {post.subtitle && (
              <p className="text-lg text-muted-foreground leading-relaxed mb-4 font-medium">
                {post.subtitle}
              </p>
            )}
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              {post.excerpt}
            </p>
          </motion.div>

          {/* Featured Image */}
          <motion.div variants={fadeUp} className="mb-12">
            <img 
              src={post.image} 
              alt={post.title}
              className="w-full h-64 md:h-96 object-cover rounded-xl shadow-lg"
            />
          </motion.div>

          {/* Article Meta */}
          <motion.div 
            variants={fadeUp}
            className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-12 border-b border-border"
          >
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{new Date(post.date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{post.readTime}</span>
              </div>
            </div>

            {/* Social Actions */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsLiked(!isLiked)}
                className={`${isLiked ? 'text-red-500' : 'text-muted-foreground'} hover:text-red-500`}
              >
                <Heart className={`h-4 w-4 mr-1 ${isLiked ? 'fill-current' : ''}`} />
                {post.likes + (isLiked ? 1 : 0)}
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`${isBookmarked ? 'text-primary' : 'text-muted-foreground'} hover:text-primary`}
              >
                <Bookmark className={`h-4 w-4 mr-1 ${isBookmarked ? 'fill-current' : ''}`} />
                Save
              </Button>

              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleShare('facebook')}
                  className="text-muted-foreground hover:text-blue-600"
                >
                  <Facebook className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleShare('twitter')}
                  className="text-muted-foreground hover:text-sky-500"
                >
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleShare('linkedin')}
                  className="text-muted-foreground hover:text-blue-700"
                >
                  <Linkedin className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Article Content */}
        <motion.article 
          className="max-w-4xl mx-auto px-6 pb-16"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div 
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ 
              __html: processContent(post.content) 
            }}
          />

          {/* Add pull quotes for specific posts */}
          {post.id === 1 && (
            <>
              <PullQuote>
                Every family is a story waiting to be told, a legacy waiting to be preserved, a voice waiting to be heard again.
              </PullQuote>
              
              <InlineCTA 
                text="Ready to preserve your family's voices forever?" 
                href="/discover-your-journey" 
              />
              
              <PullQuote>
                The stories we preserve today become the voices that guide tomorrow.
              </PullQuote>
            </>
          )}

          {post.id === 2 && (
            <>
              <PullQuote>
                Every family tree has roots that reach deeper than we imagine, branches that extend further than we know.
              </PullQuote>
              
              <InlineCTA 
                text="Discover your lost family history with advanced AI research" 
                href="/discover-your-journey" 
              />

              <PullQuote>
                Technology doesn't replace the human heart in family research—it amplifies it, making love and curiosity more powerful than ever before.
              </PullQuote>
            </>
          )}

          {post.id === 3 && (
            <>
              <PullQuote>
                A tradition is not a relic to be preserved unchanged, but a living flame to be passed from one generation to the next.
              </PullQuote>

              <InlineCTA 
                text="Discover your family roots with Purvaj →" 
                href="/discover-your-journey" 
              />

              <PullQuote>
                Every family has the power to be the bridge between what was beautiful in the past and what could be meaningful in the future.
              </PullQuote>
            </>
          )}

          {post.id === 4 && (
            <>
              <PullQuote>
                The most precious family heirlooms are not things you can hold in your hands, but memories you can hold in your heart.
              </PullQuote>

              <InlineCTA 
                text="Start preserving your family legacy today" 
                href="/discover-your-journey" 
              />
            </>
          )}

          {/* Article Footer Stats */}
          <div className="mt-16 pt-8 border-t border-border">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {post.views.toLocaleString()} views
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4" />
                  {post.comments} comments
                </span>
              </div>
              <span>Published {new Date(post.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
          </div>
        </motion.article>

        {/* Related Articles */}
        <motion.section 
          className="max-w-6xl mx-auto px-6 py-16 border-t border-border"
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h2 
            variants={fadeUp}
            className="text-3xl font-serif font-bold text-center mb-12 text-foreground"
          >
            Related Articles
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {relatedPosts.map((relatedPost) => (
              <motion.article
                key={relatedPost.id}
                variants={fadeUp}
                className="group cursor-pointer"
              >
                <Link 
                  to={`/blog/${relatedPost.id}`}
                  className="block bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-border group-hover:border-primary/30"
                >
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={relatedPost.image} 
                      alt={relatedPost.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <Badge 
                      variant="secondary" 
                      className="mb-3 text-xs bg-primary/10 text-primary border-primary/20"
                    >
                      {relatedPost.categoryLabel}
                    </Badge>
                    <h3 className="font-serif text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {relatedPost.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {relatedPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{relatedPost.readTime}</span>
                      <span>{new Date(relatedPost.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <Footer />
      </main>
    </>
  );
};

export default BlogPost;