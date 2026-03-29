'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Skeleton } from '@/components/ui/skeleton'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import {
  Sparkles,
  Image as ImageIcon,
  User,
  Palette,
  Youtube,
  Wand2,
  Download,
  Trash2,
  Heart,
  MoreVertical,
  Copy,
  RefreshCw,
  Edit3,
  Plus,
  X,
  Check,
  Loader2,
  Settings2,
  ChevronDown,
  ChevronUp,
  FileImage,
  Layers,
  Sun,
  LayoutGrid,
  Type,
  FolderOpen,
  Star,
  Clock,
} from 'lucide-react'

// Types
interface GeneratedImage {
  id: string
  prompt: string
  imageData: string
  size: string
  style: string | null
  quality: string | null
  seed: number | null
  createdAt: string
  updatedAt: string
  isFavorite: boolean
  characterId: string | null
  brandId: string | null
  projectId: string | null
  parentImageId: string | null
  editType: string | null
  isThumbnail: boolean
  thumbnailText: string | null
  character?: Character
  brand?: Brand
  project?: Project
}

interface Character {
  id: string
  name: string
  description: string
  referenceImage: string | null
  seed: number | null
  style: string | null
  createdAt: string
  _count?: { images: number }
}

interface Brand {
  id: string
  name: string
  logo: string | null
  primaryColor: string | null
  secondaryColor: string | null
  accentColor: string | null
  style: string | null
  fontPreference: string | null
  createdAt: string
  _count?: { images: number }
}

interface Project {
  id: string
  name: string
  description: string | null
  type: string
  createdAt: string
  _count?: { images: number }
}

// Constants
const IMAGE_SIZES = [
  { value: '1024x1024', label: 'Square (1024×1024)', icon: '⬜' },
  { value: '768x1344', label: 'Portrait (768×1344)', icon: '📱' },
  { value: '864x1152', label: 'Portrait Tall (864×1152)', icon: '📐' },
  { value: '1344x768', label: 'Landscape (1344×768)', icon: '🖼️' },
  { value: '1152x864', label: 'Landscape Wide (1152×864)', icon: '🌄' },
  { value: '1440x720', label: 'Wide Banner (1440×720)', icon: '🎯' },
  { value: '720x1440', label: 'Story/Reel (720×1440)', icon: '📲' },
]

const STYLE_PRESETS = [
  { value: 'none', label: 'None', description: 'No style preset' },
  { value: 'photorealistic', label: 'Photorealistic', description: 'Ultra-realistic photography' },
  { value: 'digital-art', label: 'Digital Art', description: 'Modern digital illustration' },
  { value: 'oil-painting', label: 'Oil Painting', description: 'Classical art style' },
  { value: 'watercolor', label: 'Watercolor', description: 'Soft watercolor painting' },
  { value: 'anime', label: 'Anime', description: 'Japanese animation style' },
  { value: '3d-render', label: '3D Render', description: 'CGI quality render' },
  { value: 'minimalist', label: 'Minimalist', description: 'Clean, simple design' },
  { value: 'cinematic', label: 'Cinematic', description: 'Movie-like quality' },
  { value: 'fantasy', label: 'Fantasy Art', description: 'Magical and ethereal' },
  { value: 'corporate', label: 'Corporate', description: 'Professional business style' },
  { value: 'youtube-thumbnail', label: 'YouTube Thumbnail', description: 'Bold, eye-catching style' },
]

const EDIT_TYPES = [
  { value: 'background', label: 'Change Background', icon: Layers, description: 'Replace or modify the background' },
  { value: 'style', label: 'Transform Style', icon: Palette, description: 'Change artistic style' },
  { value: 'lighting', label: 'Adjust Lighting', icon: Sun, description: 'Modify lighting conditions' },
  { value: 'elements', label: 'Modify Elements', icon: Edit3, description: 'Add or remove elements' },
  { value: 'composition', label: 'Change Composition', icon: LayoutGrid, description: 'Rearrange the layout' },
]

const THUMBNAIL_TEMPLATES = [
  { id: 'shock', name: 'Shock/Surprise', prompt: 'dramatic shocked face expression, bold colors, intense emotion' },
  { id: 'tutorial', name: 'Tutorial', prompt: 'clean setup, step-by-step visual, educational style' },
  { id: 'review', name: 'Review', prompt: 'product showcase, comparison layout, professional evaluation' },
  { id: 'gaming', name: 'Gaming', prompt: 'action-packed scene, game screenshot style, epic moment' },
  { id: 'vlog', name: 'Vlog', prompt: 'personal, lifestyle shot, authentic moment' },
  { id: 'list', name: 'List/Top 10', prompt: 'numbered elements, countdown style, organized layout' },
]

export default function Home() {
  // State
  const [activeTab, setActiveTab] = useState('generate')
  const [prompt, setPrompt] = useState('')
  const [size, setSize] = useState('1024x1024')
  const [style, setStyle] = useState('none')
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [history, setHistory] = useState<GeneratedImage[]>([])
  const [characters, setCharacters] = useState<Character[]>([])
  const [brands, setBrands] = useState<Brand[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null)
  const [selectedCharacter, setSelectedCharacter] = useState<string>('none')
  const [selectedBrand, setSelectedBrand] = useState<string>('none')
  const [selectedProject, setSelectedProject] = useState<string>('none')
  
  // Character creation state
  const [isCharacterDialogOpen, setIsCharacterDialogOpen] = useState(false)
  const [newCharacter, setNewCharacter] = useState({ name: '', description: '', style: '' })
  const [characterRefImage, setCharacterRefImage] = useState<string>('')
  
  // Brand creation state
  const [isBrandDialogOpen, setIsBrandDialogOpen] = useState(false)
  const [newBrand, setNewBrand] = useState({ 
    name: '', 
    primaryColor: '#3B82F6', 
    secondaryColor: '#1E40AF', 
    accentColor: '#F59E0B',
    style: '' 
  })
  const [brandLogo, setBrandLogo] = useState<string>('')
  
  // Image editing state
  const [editImage, setEditImage] = useState<GeneratedImage | null>(null)
  const [editType, setEditType] = useState<string>('')
  const [editInstructions, setEditInstructions] = useState('')
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  
  // YouTube thumbnail state
  const [thumbnailText, setThumbnailText] = useState('')
  const [thumbnailTemplate, setThumbnailTemplate] = useState('')
  
  // File input refs
  const characterImageRef = useRef<HTMLInputElement>(null)
  const brandLogoRef = useRef<HTMLInputElement>(null)

  // Fetch all data on mount
  const fetchAllData = useCallback(async () => {
    setIsLoading(true)
    try {
      const [imagesRes, charactersRes, brandsRes, projectsRes] = await Promise.all([
        fetch('/api/images'),
        fetch('/api/characters'),
        fetch('/api/brands'),
        fetch('/api/projects'),
      ])

      if (imagesRes.ok) setHistory(await imagesRes.json())
      if (charactersRes.ok) setCharacters(await charactersRes.json())
      if (brandsRes.ok) setBrands(await brandsRes.json())
      if (projectsRes.ok) setProjects(await projectsRes.json())
    } catch (error) {
      console.error('Failed to fetch data:', error)
      toast.error('Failed to load data')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAllData()
  }, [fetchAllData])

  // Generate image
  const handleGenerate = async (mode: 'generate' | 'character' | 'brand' | 'thumbnail' = 'generate') => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt')
      return
    }

    setIsGenerating(true)
    try {
      let finalPrompt = prompt
      
      // Add style preset if selected
      if (style !== 'none') {
        const stylePreset = STYLE_PRESETS.find(s => s.value === style)
        if (stylePreset) {
          finalPrompt = `${prompt}, ${stylePreset.label.toLowerCase()} style`
        }
      }

      // Add thumbnail template if selected
      if (mode === 'thumbnail' && thumbnailTemplate) {
        const template = THUMBNAIL_TEMPLATES.find(t => t.id === thumbnailTemplate)
        if (template) {
          finalPrompt = `${prompt}, ${template.prompt}`
        }
      }

      const response = await fetch('/api/images', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: finalPrompt,
          size,
          style: style !== 'none' ? style : null,
          characterId: selectedCharacter !== 'none' ? selectedCharacter : null,
          brandId: selectedBrand !== 'none' ? selectedBrand : null,
          projectId: selectedProject !== 'none' ? selectedProject : null,
          isThumbnail: mode === 'thumbnail',
          thumbnailText: mode === 'thumbnail' ? thumbnailText : null,
        }),
      })

      if (response.ok) {
        const newImage = await response.json()
        setHistory((prev) => [newImage, ...prev])
        toast.success('Image generated successfully!')
      } else {
        const error = await response.json()
        toast.error(error.error || 'Failed to generate image')
      }
    } catch (error) {
      console.error('Generation error:', error)
      toast.error('Failed to generate image')
    } finally {
      setIsGenerating(false)
    }
  }

  // Create character
  const handleCreateCharacter = async () => {
    if (!newCharacter.name || !newCharacter.description) {
      toast.error('Name and description are required')
      return
    }

    try {
      const response = await fetch('/api/characters', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newCharacter,
          referenceImage: characterRefImage || null,
        }),
      })

      if (response.ok) {
        const character = await response.json()
        setCharacters((prev) => [character, ...prev])
        setNewCharacter({ name: '', description: '', style: '' })
        setCharacterRefImage('')
        setIsCharacterDialogOpen(false)
        toast.success('Character created successfully!')
      }
    } catch (error) {
      console.error('Failed to create character:', error)
      toast.error('Failed to create character')
    }
  }

  // Create brand
  const handleCreateBrand = async () => {
    if (!newBrand.name) {
      toast.error('Brand name is required')
      return
    }

    try {
      const response = await fetch('/api/brands', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newBrand,
          logo: brandLogo || null,
        }),
      })

      if (response.ok) {
        const brand = await response.json()
        setBrands((prev) => [brand, ...prev])
        setNewBrand({ name: '', primaryColor: '#3B82F6', secondaryColor: '#1E40AF', accentColor: '#F59E0B', style: '' })
        setBrandLogo('')
        setIsBrandDialogOpen(false)
        toast.success('Brand created successfully!')
      }
    } catch (error) {
      console.error('Failed to create brand:', error)
      toast.error('Failed to create brand')
    }
  }

  // Edit image
  const handleEditImage = async () => {
    if (!editImage || !editType || !editInstructions) {
      toast.error('Please fill all fields')
      return
    }

    setIsGenerating(true)
    try {
      const response = await fetch('/api/edit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          parentImageId: editImage.id,
          editType,
          editInstructions,
        }),
      })

      if (response.ok) {
        const newImage = await response.json()
        setHistory((prev) => [newImage, ...prev])
        setIsEditDialogOpen(false)
        setEditImage(null)
        setEditType('')
        setEditInstructions('')
        toast.success('Image edited successfully!')
      } else {
        const error = await response.json()
        toast.error(error.error || 'Failed to edit image')
      }
    } catch (error) {
      console.error('Edit error:', error)
      toast.error('Failed to edit image')
    } finally {
      setIsGenerating(false)
    }
  }

  // Toggle favorite
  const toggleFavorite = async (image: GeneratedImage) => {
    try {
      const response = await fetch(`/api/images/${image.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isFavorite: !image.isFavorite }),
      })

      if (response.ok) {
        setHistory((prev) =>
          prev.map((img) =>
            img.id === image.id ? { ...img, isFavorite: !img.isFavorite } : img
          )
        )
        if (selectedImage?.id === image.id) {
          setSelectedImage({ ...selectedImage, isFavorite: !selectedImage.isFavorite })
        }
        toast.success(image.isFavorite ? 'Removed from favorites' : 'Added to favorites')
      }
    } catch (error) {
      console.error('Failed to toggle favorite:', error)
      toast.error('Failed to update favorite')
    }
  }

  // Delete image
  const deleteImage = async (image: GeneratedImage) => {
    try {
      const response = await fetch(`/api/images/${image.id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setHistory((prev) => prev.filter((img) => img.id !== image.id))
        if (selectedImage?.id === image.id) {
          setSelectedImage(null)
        }
        toast.success('Image deleted')
      }
    } catch (error) {
      console.error('Failed to delete image:', error)
      toast.error('Failed to delete image')
    }
  }

  // Download image
  const downloadImage = (image: GeneratedImage) => {
    const link = document.createElement('a')
    link.href = `data:image/png;base64,${image.imageData}`
    link.download = `ai-generated-${image.id}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    toast.success('Image downloaded')
  }

  // Copy prompt
  const copyPrompt = async (promptText: string) => {
    await navigator.clipboard.writeText(promptText)
    toast.success('Prompt copied to clipboard')
  }

  // Reuse prompt
  const reusePrompt = (image: GeneratedImage) => {
    setPrompt(image.prompt)
    setSize(image.size)
    if (image.style) setStyle(image.style)
    if (image.characterId) setSelectedCharacter(image.characterId)
    if (image.brandId) setSelectedBrand(image.brandId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    toast.info('Prompt loaded')
  }

  // Handle file upload for base64
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (val: string) => void) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        const base64 = reader.result as string
        setter(base64.split(',')[1]) // Remove data:image/...;base64, prefix
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur-xl dark:bg-slate-900/90">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 shadow-lg shadow-violet-500/25">
                <Wand2 className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  AI Image Studio Pro
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Professional AI Image Generation
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="gap-1.5 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                <Sparkles className="h-3 w-3" />
                {history.length} Images
              </Badge>
              <Badge variant="secondary" className="gap-1.5 bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                <User className="h-3 w-3" />
                {characters.length} Characters
              </Badge>
              <Badge variant="secondary" className="gap-1.5 bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                <Palette className="h-3 w-3" />
                {brands.length} Brands
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid bg-white dark:bg-slate-800 shadow-sm">
            <TabsTrigger value="generate" className="gap-2">
              <ImageIcon className="h-4 w-4" />
              <span className="hidden sm:inline">Generate</span>
            </TabsTrigger>
            <TabsTrigger value="character" className="gap-2">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Characters</span>
            </TabsTrigger>
            <TabsTrigger value="edit" className="gap-2">
              <Edit3 className="h-4 w-4" />
              <span className="hidden sm:inline">Edit</span>
            </TabsTrigger>
            <TabsTrigger value="brand" className="gap-2">
              <Palette className="h-4 w-4" />
              <span className="hidden sm:inline">Brand</span>
            </TabsTrigger>
            <TabsTrigger value="youtube" className="gap-2">
              <Youtube className="h-4 w-4" />
              <span className="hidden sm:inline">YouTube</span>
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Basic Generation */}
          <TabsContent value="generate" className="space-y-6">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-violet-500" />
                  Generate from Text
                </CardTitle>
                <CardDescription>
                  Describe your image and let AI bring it to life
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="mb-2 block">Prompt</Label>
                  <Textarea
                    placeholder="A majestic mountain landscape at sunset, with golden light reflecting on a crystal clear lake, photorealistic, ultra detailed, 8k resolution..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[120px] resize-none"
                    disabled={isGenerating}
                  />
                </div>

                <div className="flex flex-wrap gap-4">
                  <div className="flex-1 min-w-[200px]">
                    <Label className="mb-2 block">Size</Label>
                    <Select value={size} onValueChange={setSize} disabled={isGenerating}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {IMAGE_SIZES.map((s) => (
                          <SelectItem key={s.value} value={s.value}>
                            {s.icon} {s.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex-1 min-w-[200px]">
                    <Label className="mb-2 block">Style</Label>
                    <Select value={style} onValueChange={setStyle} disabled={isGenerating}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {STYLE_PRESETS.map((s) => (
                          <SelectItem key={s.value} value={s.value}>
                            {s.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <div className="flex-1 min-w-[200px]">
                    <Label className="mb-2 block">Character (Optional)</Label>
                    <Select value={selectedCharacter} onValueChange={setSelectedCharacter} disabled={isGenerating}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select character..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        {characters.map((c) => (
                          <SelectItem key={c.id} value={c.id}>
                            {c.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex-1 min-w-[200px]">
                    <Label className="mb-2 block">Brand (Optional)</Label>
                    <Select value={selectedBrand} onValueChange={setSelectedBrand} disabled={isGenerating}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select brand..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        {brands.map((b) => (
                          <SelectItem key={b.id} value={b.id}>
                            {b.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Advanced Options */}
                <div>
                  <button
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-violet-600 dark:text-slate-400"
                  >
                    <Settings2 className="h-4 w-4" />
                    Advanced Options
                    {showAdvanced ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                  {showAdvanced && (
                    <div className="mt-4 grid gap-4 rounded-lg border p-4 sm:grid-cols-2">
                      <div>
                        <Label className="mb-2 block">Quality</Label>
                        <Select disabled={isGenerating}>
                          <SelectTrigger>
                            <SelectValue placeholder="Standard" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="standard">Standard</SelectItem>
                            <SelectItem value="hd">HD</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="mb-2 block">Seed (Optional)</Label>
                        <Input type="number" placeholder="Random" disabled={isGenerating} />
                      </div>
                    </div>
                  )}
                </div>

                <Button
                  onClick={() => handleGenerate('generate')}
                  disabled={isGenerating || !prompt.trim()}
                  className="w-full bg-gradient-to-r from-violet-600 to-purple-600 py-6 text-lg font-semibold shadow-lg shadow-violet-500/25"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-5 w-5" />
                      Generate Image
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 2: Characters */}
          <TabsContent value="character" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Character Creation */}
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5 text-emerald-500" />
                    Create Character
                  </CardTitle>
                  <CardDescription>
                    Define a consistent character for reuse across images
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="mb-2 block">Character Name</Label>
                    <Input
                      placeholder="e.g., Captain Nova"
                      value={newCharacter.name}
                      onChange={(e) => setNewCharacter({ ...newCharacter, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label className="mb-2 block">Character Description</Label>
                    <Textarea
                      placeholder="Describe your character's appearance: hair color, eye color, clothing style, distinctive features, age, build, etc."
                      value={newCharacter.description}
                      onChange={(e) => setNewCharacter({ ...newCharacter, description: e.target.value })}
                      className="min-h-[100px]"
                    />
                  </div>
                  <div>
                    <Label className="mb-2 block">Style Notes (Optional)</Label>
                    <Input
                      placeholder="e.g., anime style, realistic, cartoon"
                      value={newCharacter.style}
                      onChange={(e) => setNewCharacter({ ...newCharacter, style: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label className="mb-2 block">Reference Image (Optional)</Label>
                    <input
                      ref={characterImageRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, setCharacterRefImage)}
                    />
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => characterImageRef.current?.click()}
                    >
                      {characterRefImage ? (
                        <>
                          <Check className="mr-2 h-4 w-4 text-emerald-500" />
                          Image Uploaded
                        </>
                      ) : (
                        <>
                          <ImageIcon className="mr-2 h-4 w-4" />
                          Upload Reference Image
                        </>
                      )}
                    </Button>
                  </div>
                  <Button onClick={handleCreateCharacter} className="w-full bg-emerald-600 hover:bg-emerald-700">
                    <Plus className="mr-2 h-4 w-4" />
                    Create Character
                  </Button>
                </CardContent>
              </Card>

              {/* Character List */}
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5 text-violet-500" />
                    Saved Characters ({characters.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[400px] pr-4">
                    {characters.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12 text-center">
                        <User className="h-12 w-12 text-slate-300 dark:text-slate-600" />
                        <p className="mt-4 text-slate-500">No characters created yet</p>
                        <p className="text-sm text-slate-400">Create a character to maintain consistency</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {characters.map((character) => (
                          <div
                            key={character.id}
                            className="flex items-start gap-3 rounded-lg border p-3 hover:bg-slate-50 dark:hover:bg-slate-800"
                          >
                            {character.referenceImage ? (
                              <img
                                src={`data:image/png;base64,${character.referenceImage}`}
                                alt={character.name}
                                className="h-16 w-16 rounded-lg object-cover"
                              />
                            ) : (
                              <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700">
                                <User className="h-8 w-8 text-slate-400" />
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-slate-900 dark:text-white">{character.name}</h4>
                              <p className="text-sm text-slate-500 line-clamp-2">{character.description}</p>
                              {character._count && (
                                <Badge variant="secondary" className="mt-1 text-xs">
                                  {character._count.images} images
                                </Badge>
                              )}
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedCharacter(character.id)
                                setActiveTab('generate')
                                toast.info(`Character "${character.name}" selected`)
                              }}
                            >
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Tab 3: Edit */}
          <TabsContent value="edit" className="space-y-6">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Edit3 className="h-5 w-5 text-amber-500" />
                  Edit Existing Images
                </CardTitle>
                <CardDescription>
                  Select an image and apply transformations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 lg:grid-cols-2">
                  {/* Image Selection */}
                  <div>
                    <Label className="mb-2 block">Select Image to Edit</Label>
                    <ScrollArea className="h-[300px] rounded-lg border p-2">
                      <div className="grid grid-cols-3 gap-2">
                        {history.slice(0, 12).map((image) => (
                          <div
                            key={image.id}
                            onClick={() => setEditImage(image)}
                            className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                              editImage?.id === image.id
                                ? 'border-violet-500 ring-2 ring-violet-500/20'
                                : 'border-transparent hover:border-slate-300'
                            }`}
                          >
                            <img
                              src={`data:image/png;base64,${image.imageData}`}
                              alt={image.prompt}
                              className="aspect-square w-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>

                  {/* Edit Options */}
                  <div className="space-y-4">
                    {editImage && (
                      <div className="flex items-center gap-2 rounded-lg bg-slate-100 p-2 dark:bg-slate-800">
                        <img
                          src={`data:image/png;base64,${editImage.imageData}`}
                          alt="Selected"
                          className="h-16 w-16 rounded object-cover"
                        />
                        <p className="flex-1 text-sm text-slate-600 line-clamp-2 dark:text-slate-300">
                          {editImage.prompt}
                        </p>
                      </div>
                    )}

                    <div>
                      <Label className="mb-2 block">Edit Type</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {EDIT_TYPES.map((type) => (
                          <button
                            key={type.value}
                            onClick={() => setEditType(type.value)}
                            disabled={!editImage}
                            className={`flex items-center gap-2 rounded-lg border p-3 text-left transition-all ${
                              editType === type.value
                                ? 'border-violet-500 bg-violet-50 dark:bg-violet-950'
                                : 'border-slate-200 hover:border-slate-300 dark:border-slate-700'
                            } disabled:opacity-50`}
                          >
                            <type.icon className="h-5 w-5 text-violet-500" />
                            <div>
                              <div className="text-sm font-medium">{type.label}</div>
                              <div className="text-xs text-slate-500">{type.description}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label className="mb-2 block">Edit Instructions</Label>
                      <Textarea
                        placeholder="e.g., Replace the background with a sunset beach scene..."
                        value={editInstructions}
                        onChange={(e) => setEditInstructions(e.target.value)}
                        disabled={!editImage || !editType}
                        className="min-h-[80px]"
                      />
                    </div>

                    <Button
                      onClick={() => {
                        if (editImage && editType && editInstructions) {
                          setIsEditDialogOpen(true)
                        }
                      }}
                      disabled={!editImage || !editType || !editInstructions}
                      className="w-full bg-amber-600 hover:bg-amber-700"
                    >
                      <Edit3 className="mr-2 h-4 w-4" />
                      Apply Edit
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 4: Brand */}
          <TabsContent value="brand" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Brand Creation */}
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5 text-blue-500" />
                    Create Brand Profile
                  </CardTitle>
                  <CardDescription>
                    Define your brand identity for consistent image generation
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="mb-2 block">Brand Name</Label>
                    <Input
                      placeholder="e.g., TechCorp"
                      value={newBrand.name}
                      onChange={(e) => setNewBrand({ ...newBrand, name: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label className="mb-2 block">Primary Color</Label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={newBrand.primaryColor}
                          onChange={(e) => setNewBrand({ ...newBrand, primaryColor: e.target.value })}
                          className="h-10 w-10 rounded cursor-pointer"
                        />
                        <Input
                          value={newBrand.primaryColor}
                          onChange={(e) => setNewBrand({ ...newBrand, primaryColor: e.target.value })}
                          className="flex-1"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="mb-2 block">Secondary Color</Label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={newBrand.secondaryColor}
                          onChange={(e) => setNewBrand({ ...newBrand, secondaryColor: e.target.value })}
                          className="h-10 w-10 rounded cursor-pointer"
                        />
                        <Input
                          value={newBrand.secondaryColor}
                          onChange={(e) => setNewBrand({ ...newBrand, secondaryColor: e.target.value })}
                          className="flex-1"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="mb-2 block">Accent Color</Label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={newBrand.accentColor}
                          onChange={(e) => setNewBrand({ ...newBrand, accentColor: e.target.value })}
                          className="h-10 w-10 rounded cursor-pointer"
                        />
                        <Input
                          value={newBrand.accentColor}
                          onChange={(e) => setNewBrand({ ...newBrand, accentColor: e.target.value })}
                          className="flex-1"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label className="mb-2 block">Style Guidelines</Label>
                    <Textarea
                      placeholder="Describe your brand's visual style: modern, minimalist, bold, playful, professional..."
                      value={newBrand.style}
                      onChange={(e) => setNewBrand({ ...newBrand, style: e.target.value })}
                      className="min-h-[80px]"
                    />
                  </div>

                  <div>
                    <Label className="mb-2 block">Brand Logo (Optional)</Label>
                    <input
                      ref={brandLogoRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, setBrandLogo)}
                    />
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => brandLogoRef.current?.click()}
                    >
                      {brandLogo ? (
                        <>
                          <Check className="mr-2 h-4 w-4 text-emerald-500" />
                          Logo Uploaded
                        </>
                      ) : (
                        <>
                          <ImageIcon className="mr-2 h-4 w-4" />
                          Upload Logo
                        </>
                      )}
                    </Button>
                  </div>

                  <Button onClick={handleCreateBrand} className="w-full bg-blue-600 hover:bg-blue-700">
                    <Plus className="mr-2 h-4 w-4" />
                    Create Brand
                  </Button>
                </CardContent>
              </Card>

              {/* Brand List */}
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="h-5 w-5 text-blue-500" />
                    Saved Brands ({brands.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[400px] pr-4">
                    {brands.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12 text-center">
                        <Palette className="h-12 w-12 text-slate-300 dark:text-slate-600" />
                        <p className="mt-4 text-slate-500">No brands created yet</p>
                        <p className="text-sm text-slate-400">Create a brand profile for consistent visuals</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {brands.map((brand) => (
                          <div
                            key={brand.id}
                            className="rounded-lg border p-4 hover:bg-slate-50 dark:hover:bg-slate-800"
                          >
                            <div className="flex items-center gap-3">
                              <div className="flex -space-x-1">
                                <div
                                  className="h-6 w-6 rounded-full border-2 border-white dark:border-slate-800"
                                  style={{ backgroundColor: brand.primaryColor || '#3B82F6' }}
                                />
                                <div
                                  className="h-6 w-6 rounded-full border-2 border-white dark:border-slate-800"
                                  style={{ backgroundColor: brand.secondaryColor || '#1E40AF' }}
                                />
                                <div
                                  className="h-6 w-6 rounded-full border-2 border-white dark:border-slate-800"
                                  style={{ backgroundColor: brand.accentColor || '#F59E0B' }}
                                />
                              </div>
                              <h4 className="font-semibold text-slate-900 dark:text-white">{brand.name}</h4>
                              {brand._count && (
                                <Badge variant="secondary" className="ml-auto text-xs">
                                  {brand._count.images} images
                                </Badge>
                              )}
                            </div>
                            {brand.style && (
                              <p className="mt-2 text-sm text-slate-500">{brand.style}</p>
                            )}
                            <Button
                              variant="outline"
                              size="sm"
                              className="mt-2"
                              onClick={() => {
                                setSelectedBrand(brand.id)
                                setActiveTab('generate')
                                toast.info(`Brand "${brand.name}" selected`)
                              }}
                            >
                              Use This Brand
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Tab 5: YouTube Thumbnails */}
          <TabsContent value="youtube" className="space-y-6">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Youtube className="h-5 w-5 text-red-500" />
                  YouTube Thumbnail Generator
                </CardTitle>
                <CardDescription>
                  Create eye-catching thumbnails optimized for YouTube
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="mb-2 block">Thumbnail Template</Label>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {THUMBNAIL_TEMPLATES.map((template) => (
                      <button
                        key={template.id}
                        onClick={() => {
                          setThumbnailTemplate(template.id)
                          setPrompt(prev => prev || template.prompt)
                        }}
                        className={`rounded-lg border p-3 text-left transition-all ${
                          thumbnailTemplate === template.id
                            ? 'border-red-500 bg-red-50 dark:bg-red-950'
                            : 'border-slate-200 hover:border-slate-300 dark:border-slate-700'
                        }`}
                      >
                        <div className="font-medium text-sm">{template.name}</div>
                        <div className="text-xs text-slate-500 mt-1 line-clamp-2">{template.prompt}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="mb-2 block">Scene Description</Label>
                  <Textarea
                    placeholder="Describe your thumbnail scene: e.g., A person with shocked expression looking at a laptop, dramatic lighting..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[100px]"
                    disabled={isGenerating}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label className="mb-2 block">Text Overlay (Optional)</Label>
                    <Input
                      placeholder="e.g., SHOCKING REVEAL!"
                      value={thumbnailText}
                      onChange={(e) => setThumbnailText(e.target.value)}
                    />
                    <p className="mt-1 text-xs text-slate-500">
                      Note: AI will incorporate this as part of the image composition
                    </p>
                  </div>
                  <div>
                    <Label className="mb-2 block">Thumbnail Size</Label>
                    <Select value={size} onValueChange={setSize} disabled={isGenerating}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1344x768">📺 Landscape (1344×768) - Recommended</SelectItem>
                        <SelectItem value="1440x720">🎯 Wide Banner (1440×720)</SelectItem>
                        <SelectItem value="1152x864">🖼️ Standard (1152×864)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <Label className="mb-2 block">Style</Label>
                    <Select value={style} onValueChange={setStyle} disabled={isGenerating}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="youtube-thumbnail">YouTube Thumbnail Style</SelectItem>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="cinematic">Cinematic</SelectItem>
                        <SelectItem value="digital-art">Digital Art</SelectItem>
                        <SelectItem value="photorealistic">Photorealistic</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex-1">
                    <Label className="mb-2 block">Brand (Optional)</Label>
                    <Select value={selectedBrand} onValueChange={setSelectedBrand} disabled={isGenerating}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select brand..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        {brands.map((b) => (
                          <SelectItem key={b.id} value={b.id}>
                            {b.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button
                  onClick={() => handleGenerate('thumbnail')}
                  disabled={isGenerating || !prompt.trim()}
                  className="w-full bg-gradient-to-r from-red-600 to-rose-600 py-6 text-lg font-semibold shadow-lg shadow-red-500/25"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Generating Thumbnail...
                    </>
                  ) : (
                    <>
                      <Youtube className="mr-2 h-5 w-5" />
                      Generate YouTube Thumbnail
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* YouTube Thumbnail Tips */}
            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  YouTube Thumbnail Best Practices
                </h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="flex items-start gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-yellow-100 dark:bg-yellow-900">
                      <Type className="h-4 w-4 text-yellow-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">Bold Text</div>
                      <div className="text-xs text-slate-500">Use 3-5 words max, readable at small sizes</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-100 dark:bg-red-900">
                      <Heart className="h-4 w-4 text-red-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">Emotional Faces</div>
                      <div className="text-xs text-slate-500">Expressive faces increase CTR</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                      <Palette className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">High Contrast</div>
                      <div className="text-xs text-slate-500">Bright colors stand out</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                      <Sparkles className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">Brand Consistency</div>
                      <div className="text-xs text-slate-500">Use your brand colors/style</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* History Gallery */}
        <Card className="mt-6 border-0 shadow-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-slate-500" />
                Recent Generations
              </CardTitle>
              <Badge variant="secondary">{history.length} images</Badge>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {[...Array(8)].map((_, i) => (
                  <Skeleton key={i} className="aspect-square rounded-xl" />
                ))}
              </div>
            ) : history.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <ImageIcon className="h-16 w-16 text-slate-300 dark:text-slate-600" />
                <h3 className="mt-4 text-lg font-semibold text-slate-700 dark:text-slate-300">
                  No images generated yet
                </h3>
                <p className="mt-2 max-w-sm text-slate-500">
                  Start creating images using the tools above. Your generations will appear here.
                </p>
              </div>
            ) : (
              <ScrollArea className="h-[500px]">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 pr-4">
                  {history.map((image) => (
                    <div
                      key={image.id}
                      className="group relative overflow-hidden rounded-xl border bg-white shadow-sm transition-all hover:shadow-lg dark:bg-slate-900"
                    >
                      <div
                        className="relative aspect-square cursor-pointer"
                        onClick={() => setSelectedImage(image)}
                      >
                        <img
                          src={`data:image/png;base64,${image.imageData}`}
                          alt={image.prompt}
                          className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        />
                        {image.isFavorite && (
                          <div className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-rose-500 shadow">
                            <Heart className="h-3 w-3 fill-white text-white" />
                          </div>
                        )}
                        {image.isThumbnail && (
                          <Badge className="absolute left-2 top-2 bg-red-500 text-white">
                            <Youtube className="mr-1 h-3 w-3" />
                            YT
                          </Badge>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                        <div className="absolute bottom-0 left-0 right-0 translate-y-full transform p-2 transition-transform group-hover:translate-y-0">
                          <div className="flex gap-1">
                            <Button
                              size="sm"
                              variant="secondary"
                              className="flex-1 bg-white/90 text-xs backdrop-blur-sm dark:bg-slate-800/90"
                              onClick={(e) => {
                                e.stopPropagation()
                                reusePrompt(image)
                              }}
                            >
                              <RefreshCw className="mr-1 h-3 w-3" />
                              Reuse
                            </Button>
                            <Button
                              size="sm"
                              variant="secondary"
                              className="w-8 p-0 bg-white/90 backdrop-blur-sm dark:bg-slate-800/90"
                              onClick={(e) => {
                                e.stopPropagation()
                                toggleFavorite(image)
                              }}
                            >
                              <Heart
                                className={`h-4 w-4 ${image.isFavorite ? 'fill-rose-500 text-rose-500' : ''}`}
                              />
                            </Button>
                            <Button
                              size="sm"
                              variant="secondary"
                              className="w-8 p-0 bg-white/90 backdrop-blur-sm dark:bg-slate-800/90"
                              onClick={(e) => {
                                e.stopPropagation()
                                downloadImage(image)
                              }}
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                      <div className="p-2">
                        <p className="line-clamp-2 text-xs text-slate-600 dark:text-slate-300">
                          {image.prompt}
                        </p>
                        <div className="mt-1 flex items-center gap-2 text-[10px] text-slate-400">
                          <span>{image.size}</span>
                          {image.character && (
                            <>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                {image.character.name}
                              </span>
                            </>
                          )}
                          {image.brand && (
                            <>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Palette className="h-3 w-3" />
                                {image.brand.name}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}
          </CardContent>
        </Card>
      </main>

      {/* Image Detail Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
          {selectedImage && (
            <div className="space-y-4">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5 text-violet-500" />
                  Image Details
                </DialogTitle>
              </DialogHeader>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="relative overflow-hidden rounded-lg border">
                  <img
                    src={`data:image/png;base64,${selectedImage.imageData}`}
                    alt={selectedImage.prompt}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="space-y-4">
                  <div>
                    <Label className="text-xs font-medium text-slate-500">Prompt</Label>
                    <ScrollArea className="h-24 rounded border bg-slate-50 p-2 dark:bg-slate-800">
                      <p className="text-sm">{selectedImage.prompt}</p>
                    </ScrollArea>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-slate-500">Size:</span>
                      <span className="ml-2 font-medium">{selectedImage.size}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Style:</span>
                      <span className="ml-2 font-medium">{selectedImage.style || 'None'}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Created:</span>
                      <span className="ml-2 font-medium">
                        {new Date(selectedImage.createdAt).toLocaleString()}
                      </span>
                    </div>
                    {selectedImage.character && (
                      <div>
                        <span className="text-slate-500">Character:</span>
                        <span className="ml-2 font-medium">{selectedImage.character.name}</span>
                      </div>
                    )}
                    {selectedImage.brand && (
                      <div>
                        <span className="text-slate-500">Brand:</span>
                        <span className="ml-2 font-medium">{selectedImage.brand.name}</span>
                      </div>
                    )}
                    {selectedImage.editType && (
                      <div>
                        <span className="text-slate-500">Edit Type:</span>
                        <span className="ml-2 font-medium">{selectedImage.editType}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" onClick={() => reusePrompt(selectedImage)}>
                      <RefreshCw className="mr-1 h-4 w-4" />
                      Reuse
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => copyPrompt(selectedImage.prompt)}>
                      <Copy className="mr-1 h-4 w-4" />
                      Copy
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleFavorite(selectedImage)}
                    >
                      <Heart
                        className={`mr-1 h-4 w-4 ${selectedImage.isFavorite ? 'fill-rose-500 text-rose-500' : ''}`}
                      />
                      {selectedImage.isFavorite ? 'Unfavorite' : 'Favorite'}
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => downloadImage(selectedImage)}>
                      <Download className="mr-1 h-4 w-4" />
                      Download
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditImage(selectedImage)
                        setSelectedImage(null)
                        setActiveTab('edit')
                      }}
                    >
                      <Edit3 className="mr-1 h-4 w-4" />
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => {
                        deleteImage(selectedImage)
                        setSelectedImage(null)
                      }}
                    >
                      <Trash2 className="mr-1 h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Confirmation Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Apply Image Edit</DialogTitle>
            <DialogDescription>
              This will generate a new image based on your edit instructions.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="rounded-lg bg-slate-100 p-3 dark:bg-slate-800">
              <p className="text-sm">
                <span className="font-medium">Edit Type:</span> {EDIT_TYPES.find(t => t.value === editType)?.label}
              </p>
              <p className="text-sm mt-1">
                <span className="font-medium">Instructions:</span> {editInstructions}
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditImage} disabled={isGenerating}>
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Edit3 className="mr-2 h-4 w-4" />
                  Apply Edit
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="mt-8 border-t bg-white py-6 dark:bg-slate-900">
        <div className="container mx-auto px-4 text-center text-sm text-slate-500">
          <p>AI Image Studio Pro — Professional AI-Powered Image Generation</p>
        </div>
      </footer>
    </div>
  )
}
