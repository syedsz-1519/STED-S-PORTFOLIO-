import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Github, Star, GitFork, BookOpen, Users, Code, RefreshCw, Trophy, Calendar } from 'lucide-react';

interface GithubUser {
  login: string;
  avatar_url: string;
  html_url: string;
  name: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

interface GithubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  updated_at: string;
}

export default function GithubStats() {
  const [user, setUser] = useState<GithubUser | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [languages, setLanguages] = useState<{ name: string; count: number; percentage: number; color: string }[]>([]);
  const [totalStars, setTotalStars] = useState(0);
  const [totalForks, setTotalForks] = useState(0);

  const username = 'syedshahnawaz';

  const fetchGithubData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch user profile
      const userRes = await fetch(`https://api.github.com/users/${username}`);
      if (!userRes.ok) {
        throw new Error('Failed to fetch GitHub profile');
      }
      const userData: GithubUser = await userRes.json();
      setUser(userData);

      // Fetch all repositories (up to 100 to calculate statistics accurately)
      const reposRes = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`);
      if (!reposRes.ok) {
        throw new Error('Failed to fetch GitHub repositories');
      }
      const reposData: GithubRepo[] = await reposRes.json();

      // Filter out forks if desired, or keep all
      const publicRepos = reposData.filter(repo => !repo.html_url.includes('/fork/'));

      // Calculate total stars & forks
      let starsSum = 0;
      let forksSum = 0;
      const langCounts: { [key: string]: number } = {};

      publicRepos.forEach(repo => {
        starsSum += repo.stargazers_count;
        forksSum += repo.forks_count;
        if (repo.language) {
          langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
        }
      });

      setTotalStars(starsSum);
      setTotalForks(forksSum);

      // Calculate top languages
      const totalLangRepos = Object.values(langCounts).reduce((a, b) => a + b, 0);
      const colorsMap: { [key: string]: string } = {
        TypeScript: '#3178c6',
        JavaScript: '#f1e05a',
        Python: '#3572A5',
        HTML: '#e34c26',
        CSS: '#563d7c',
        Vue: '#41b883',
        React: '#61dafb',
        Java: '#b07219',
        Go: '#00ADD8',
        C: '#555555',
        Cplusplus: '#f34b7d',
        PHP: '#4F5D95',
      };

      const sortedLangs = Object.entries(langCounts)
        .map(([name, count]) => ({
          name,
          count,
          percentage: totalLangRepos > 0 ? Math.round((count / totalLangRepos) * 100) : 0,
          color: colorsMap[name] || '#8b5cf6'
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5); // Top 5 languages

      setLanguages(sortedLangs);

      // Get featured/recent repositories (sorted by stars, limit to 4)
      const sortedRepos = [...publicRepos]
        .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
        .slice(0, 4);
      setRepos(sortedRepos);

    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error loading GitHub stats');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGithubData();
  }, []);

  return (
    <section id="github-stats" className="section relative overflow-hidden bg-[#FFFFFF] border-b border-gray-200/50">
      {/* Background gradients */}
      <div className="absolute top-[30%] right-[10%] w-[25rem] h-[25rem] rounded-full bg-primary/5 blur-[100px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] left-[5%] w-[20rem] h-[20rem] rounded-full bg-primary/5 blur-[90px] pointer-events-none z-0" />

      <div className="container mx-auto max-w-5xl relative z-10 px-4">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 tracking-tight flex items-center gap-3">
              <Github className="w-8 h-8 text-primary" />
              GitHub Live Stats
            </h2>
          </div>
          <button
            onClick={fetchGithubData}
            id="refresh-github-stats-btn"
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider text-gray-700 bg-white border border-gray-200 rounded-xl skeuo-card cursor-pointer hover:text-primary transition-all duration-300 disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-primary' : ''}`} />
            {loading ? 'Refreshing...' : 'Refresh Stats'}
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1 h-80 rounded-2xl skeuo-card animate-pulse bg-gray-50 flex items-center justify-center">
              <span className="text-xs font-mono text-gray-400">Syncing user profile...</span>
            </div>
            <div className="md:col-span-2 h-80 rounded-2xl skeuo-card animate-pulse bg-gray-50 flex items-center justify-center">
              <span className="text-xs font-mono text-gray-400">Analyzing repository intelligence...</span>
            </div>
          </div>
        ) : error ? (
          <div className="p-8 text-center bg-red-50/50 border border-red-200 rounded-2xl max-w-lg mx-auto">
            <p className="text-sm font-semibold text-red-600 mb-3">{error}</p>
            <p className="text-xs text-red-400 mb-4">The GitHub API rate limit might be exceeded or there is a connectivity issue.</p>
            <button
              onClick={fetchGithubData}
              id="retry-github-stats-btn"
              className="px-4 py-2 text-xs font-bold font-mono text-white bg-primary hover:bg-primary-hover rounded-xl shadow-md transition-all cursor-pointer"
            >
              Retry Sync
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Left Panel: Profile Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1 skeuo-card p-6 flex flex-col gap-6"
            >
              <div className="flex items-center gap-4">
                <img
                  src={user?.avatar_url}
                  alt={`${user?.name}'s Github Avatar`}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-2xl border border-gray-200/80 shadow-inner object-cover"
                />
                <div>
                  <h3 className="font-display font-bold text-gray-900 text-lg leading-snug">{user?.name}</h3>
                  <a
                    href={user?.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-primary hover:underline flex items-center gap-1 mt-1"
                  >
                    @{user?.login}
                    <Github className="w-3 h-3 inline-block" />
                  </a>
                </div>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed font-normal">
                {user?.bio || "AI/ML and Full-Stack Developer specializing in high-performance digital architectures."}
              </p>

              {/* Grid of basic stats */}
              <div className="grid grid-cols-2 gap-4 border-t border-b border-gray-100 py-4">
                <div className="text-center">
                  <div className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider mb-1">Followers</div>
                  <div className="text-xl font-display font-bold text-gray-950 flex items-center justify-center gap-1.5">
                    <Users className="w-4 h-4 text-primary shrink-0" />
                    {user?.followers}
                  </div>
                </div>
                <div className="text-center border-l border-gray-100">
                  <div className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider mb-1">Public Repos</div>
                  <div className="text-xl font-display font-bold text-gray-950 flex items-center justify-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-primary shrink-0" />
                    {user?.public_repos}
                  </div>
                </div>
              </div>

              {/* Dynamic Languages section */}
              <div>
                <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                  <Code className="w-3.5 h-3.5 text-primary" />
                  Language Spectrum
                </h4>
                <div className="space-y-3">
                  {languages.map((lang) => (
                    <div key={lang.name} className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-semibold text-gray-700 flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: lang.color }} />
                          {lang.name}
                        </span>
                        <span className="font-mono text-gray-400 font-medium">{lang.percentage}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                        />
                      </div>
                    </div>
                  ))}
                  {languages.length === 0 && (
                    <p className="text-xs font-mono text-gray-400">No language data found.</p>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Right Panel: Repository Grid & Dynamic Metrics */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              
              {/* Overall Metrics Cards */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-4"
              >
                <div className="p-4 bg-white rounded-xl skeuo-card text-center flex flex-col justify-center items-center">
                  <Trophy className="w-5 h-5 text-yellow-500 mb-2" />
                  <div className="font-mono text-[9px] text-[#1B4FFF] tracking-wider uppercase font-bold mb-1">TOTAL STARS</div>
                  <div className="font-display text-2xl font-bold text-gray-900">{totalStars}</div>
                  <div className="text-[9px] text-gray-400 font-mono mt-1">Earned on public projects</div>
                </div>

                <div className="p-4 bg-white rounded-xl skeuo-card text-center flex flex-col justify-center items-center">
                  <GitFork className="w-5 h-5 text-green-500 mb-2" />
                  <div className="font-mono text-[9px] text-[#1B4FFF] tracking-wider uppercase font-bold mb-1">TOTAL FORKS</div>
                  <div className="font-display text-2xl font-bold text-gray-900">{totalForks}</div>
                  <div className="text-[9px] text-gray-400 font-mono mt-1">Community duplications</div>
                </div>

                <div className="p-4 bg-white rounded-xl skeuo-card text-center flex flex-col justify-center items-center">
                  <Calendar className="w-5 h-5 text-purple-500 mb-2" />
                  <div className="font-mono text-[9px] text-[#1B4FFF] tracking-wider uppercase font-bold mb-1">MEMBER SINCE</div>
                  <div className="font-display text-xl font-bold text-gray-900 leading-normal">
                    {user?.created_at ? new Date(user.created_at).getFullYear() : '2018'}
                  </div>
                  <div className="text-[9px] text-gray-400 font-mono mt-1">Active contributor lifecycle</div>
                </div>
              </motion.div>

              {/* Selected Repositories List */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="skeuo-card p-6 flex flex-col gap-4"
              >
                <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-primary" />
                  Top & Recent Repositories
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {repos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-4 bg-white dark:bg-[#111111] border border-gray-200/50 dark:border-gray-800 rounded-xl hover:border-primary/40 transition-all duration-300 flex flex-col justify-between hover:shadow-sm"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="font-display font-bold text-sm text-gray-900 group-hover:text-primary transition-colors truncate">
                            {repo.name}
                          </span>
                          {repo.language && (
                            <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-gray-50 border border-gray-100 text-gray-500 font-semibold shrink-0">
                              {repo.language}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-4 font-normal">
                          {repo.description || "No description provided for this public project."}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-gray-50 dark:border-gray-900/50 pt-2 text-[10px] font-mono text-gray-400">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1 hover:text-yellow-500">
                            <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                            {repo.stargazers_count}
                          </span>
                          <span className="flex items-center gap-1 hover:text-green-500">
                            <GitFork className="w-3.5 h-3.5 text-green-500" />
                            {repo.forks_count}
                          </span>
                        </div>
                        <span>Updated {new Date(repo.updated_at).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span>
                      </div>
                    </a>
                  ))}
                  {repos.length === 0 && (
                    <div className="col-span-2 text-center py-8">
                      <p className="text-xs font-mono text-gray-400">No public repositories found.</p>
                    </div>
                  )}
                </div>
              </motion.div>

            </div>

          </div>
        )}
      </div>
    </section>
  );
}
