import React, { useState } from 'react'
import { Users, Plus, Heart, MessageCircle, Share, Search, Filter, Bookmark, ChevronDown } from 'lucide-react'
import Card from './ui/Card'
import { useApp } from '../App'

const Community = () => {
  const { user } = useApp()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Jessica Miller',
      authorRole: 'Mom of 3',
      avatar: 'JM',
      timestamp: '2 hours ago',
      category: 'meal-planning',
      title: 'Quick weeknight dinner ideas that kids actually eat?',
      content: 'I\'m running out of ideas for healthy weeknight dinners that my picky eaters will actually finish. Looking for suggestions that take 30 minutes or less!',
      likes: 24,
      comments: 8,
      bookmarks: 3,
      tags: ['dinner', 'kids', 'quick', 'healthy'],
      hasLiked: false,
      hasBookmarked: false
    },
    {
      id: 2,
      author: 'Amanda Chen',
      authorRole: 'Working Mom',
      avatar: 'AC',
      timestamp: '4 hours ago',
      category: 'parenting',
      title: 'How do you handle bedtime routines with multiple kids?',
      content: 'With a 3-year-old and 6-year-old, bedtime has become chaos. They have different needs but I\'m exhausted by 8pm. What works for your family?',
      likes: 31,
      comments: 12,
      bookmarks: 7,
      tags: ['bedtime', 'routine', 'multiple-kids'],
      hasLiked: true,
      hasBookmarked: false
    },
    {
      id: 3,
      author: 'Dr. Sarah Kim',
      authorRole: 'Pediatric Nutritionist',
      avatar: 'SK',
      timestamp: '6 hours ago',
      category: 'expert',
      title: 'Expert Q&A: Nutrition myths every mom should know',
      content: 'I\'m here to answer your questions about children\'s nutrition! Let\'s bust some common myths and talk about building healthy eating habits that actually stick.',
      likes: 67,
      comments: 23,
      bookmarks: 18,
      tags: ['nutrition', 'expert', 'myths', 'healthy-eating'],
      hasLiked: false,
      hasBookmarked: true,
      isExpert: true
    },
    {
      id: 4,
      author: 'Maria Rodriguez',
      authorRole: 'Mom of twins',
      avatar: 'MR',
      timestamp: '8 hours ago',
      category: 'self-care',
      title: 'Found 5 minutes for mindfulness today!',
      content: 'Used the breathing exercise from MomOS while the twins napped. It\'s amazing how much better I feel after just 5 minutes. Small wins matter! 🧘‍♀️',
      likes: 42,
      comments: 5,
      bookmarks: 2,
      tags: ['mindfulness', 'self-care', 'small-wins'],
      hasLiked: false,
      hasBookmarked: false
    },
    {
      id: 5,
      author: 'Emily Johnson',
      authorRole: 'New Mom',
      avatar: 'EJ',
      timestamp: '12 hours ago',
      category: 'support',
      title: 'Struggling with mom guilt - anyone else?',
      content: 'Three months in and the mom guilt is real. Feeling like I\'m not doing enough, not present enough, not patient enough. How do you cope with these feelings?',
      likes: 89,
      comments: 34,
      bookmarks: 12,
      tags: ['mom-guilt', 'support', 'feelings', 'new-mom'],
      hasLiked: true,
      hasBookmarked: true
    }
  ])

  const categories = [
    { id: 'all', name: 'All Posts', count: posts.length },
    { id: 'meal-planning', name: 'Meal Planning', count: 12 },
    { id: 'parenting', name: 'Parenting Tips', count: 24 },
    { id: 'self-care', name: 'Self Care', count: 18 },
    { id: 'support', name: 'Support & Encouragement', count: 31 },
    { id: 'expert', name: 'Expert Q&A', count: 6 }
  ]

  const [searchTerm, setSearchTerm] = useState('')
  const [showNewPostModal, setShowNewPostModal] = useState(false)

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const toggleLike = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          hasLiked: !post.hasLiked,
          likes: post.hasLiked ? post.likes - 1 : post.likes + 1
        }
      }
      return post
    }))
  }

  const toggleBookmark = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          hasBookmarked: !post.hasBookmarked,
          bookmarks: post.hasBookmarked ? post.bookmarks - 1 : post.bookmarks + 1
        }
      }
      return post
    }))
  }

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-textPrimary mb-2">Community</h1>
          <p className="text-textSecondary">Connect, share, and support each other</p>
        </div>
        <button
          onClick={() => setShowNewPostModal(true)}
          className="flex items-center justify-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors mt-4 lg:mt-0"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Post
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="xl:col-span-1 space-y-6">
          {/* Search */}
          <Card>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary w-4 h-4" />
              <input
                type="text"
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </Card>

          {/* Categories */}
          <Card>
            <h3 className="font-semibold text-textPrimary mb-4">Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors text-left ${
                    selectedCategory === category.id
                      ? 'bg-primary text-white'
                      : 'text-textSecondary hover:bg-gray-100'
                  }`}
                >
                  <span className="text-sm">{category.name}</span>
                  <span className="text-xs">{category.count}</span>
                </button>
              ))}
            </div>
          </Card>

          {/* Community Stats */}
          <Card>
            <h3 className="font-semibold text-textPrimary mb-4">Community Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-textSecondary">Active Members</span>
                <span className="text-sm font-medium text-textPrimary">2,847</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-textSecondary">Posts This Week</span>
                <span className="text-sm font-medium text-textPrimary">124</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-textSecondary">Expert Sessions</span>
                <span className="text-sm font-medium text-textPrimary">3</span>
              </div>
            </div>
          </Card>

          {/* Trending Tags */}
          <Card>
            <h3 className="font-semibold text-textPrimary mb-4">Trending Tags</h3>
            <div className="flex flex-wrap gap-2">
              {['meal-prep', 'self-care', 'toddler-tips', 'work-life-balance', 'sleep-training'].map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-gray-100 text-xs text-textSecondary rounded hover:bg-gray-200 cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </Card>
        </div>

        {/* Posts Feed */}
        <div className="xl:col-span-3">
          <div className="space-y-6">
            {filteredPosts.map((post) => (
              <Card key={post.id} className="hover:shadow-md transition-shadow">
                {/* Post Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${
                      post.isExpert ? 'bg-purple-500' : 'bg-accent'
                    }`}>
                      {post.avatar}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium text-textPrimary">{post.author}</h4>
                        {post.isExpert && (
                          <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full">
                            Expert
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-textSecondary">{post.authorRole} • {post.timestamp}</p>
                    </div>
                  </div>
                  <button className="text-textSecondary hover:text-textPrimary">
                    <ChevronDown className="w-5 h-5" />
                  </button>
                </div>

                {/* Post Content */}
                <div className="mb-4">
                  <h3 className="font-semibold text-textPrimary mb-2">{post.title}</h3>
                  <p className="text-textSecondary">{post.content}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 text-xs text-textSecondary rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Post Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-6">
                    <button
                      onClick={() => toggleLike(post.id)}
                      className={`flex items-center space-x-2 transition-colors ${
                        post.hasLiked ? 'text-red-500' : 'text-textSecondary hover:text-red-500'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${post.hasLiked ? 'fill-current' : ''}`} />
                      <span className="text-sm">{post.likes}</span>
                    </button>
                    <button className="flex items-center space-x-2 text-textSecondary hover:text-primary transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-sm">{post.comments}</span>
                    </button>
                    <button className="flex items-center space-x-2 text-textSecondary hover:text-primary transition-colors">
                      <Share className="w-4 h-4" />
                      <span className="text-sm">Share</span>
                    </button>
                  </div>
                  <button
                    onClick={() => toggleBookmark(post.id)}
                    className={`transition-colors ${
                      post.hasBookmarked ? 'text-yellow-500' : 'text-textSecondary hover:text-yellow-500'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${post.hasBookmarked ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-8">
            <button className="px-6 py-3 border border-gray-300 text-textPrimary rounded-md hover:bg-gray-50 transition-colors">
              Load More Posts
            </button>
          </div>
        </div>
      </div>

      {/* New Post Modal */}
      {showNewPostModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-textPrimary">Create New Post</h3>
                <button
                  onClick={() => setShowNewPostModal(false)}
                  className="text-textSecondary hover:text-textPrimary"
                >
                  ✕
                </button>
              </div>

              <form className="space-y-4">
                <div>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>Select Category</option>
                    {categories.filter(c => c.id !== 'all').map(category => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <input
                    type="text"
                    placeholder="Post title..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <textarea
                    rows={6}
                    placeholder="Share your thoughts, ask questions, or offer support..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  ></textarea>
                </div>

                <div>
                  <input
                    type="text"
                    placeholder="Add tags (comma separated)..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowNewPostModal(false)}
                    className="px-4 py-2 border border-gray-300 text-textPrimary rounded-md hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
                  >
                    Post
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Community